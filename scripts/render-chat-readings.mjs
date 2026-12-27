// Run from marutto-study after preparing drafts. The caller supplies GEMINI_API_KEY.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
// An optional local plan assigns whole lessons before rendering. Never
// redirect a throttled request to another project.
const plan = 'tmp/audio-split.json';
const assigned = fs.existsSync(plan) ? new Set(JSON.parse(fs.readFileSync(plan, 'utf8'))) : null;
const original = process.argv.includes('--original');
if (original && !assigned) throw Error('Missing audio split plan');
// Explicit single-project run. Stop the split workers before starting this mode.
const remaining = process.argv.includes('--remaining');
if (remaining && !original) throw Error('--remaining requires --original');
const profile = original ? 'original' : 'local';
const envFile = original ? process.env.CHAT_ORIGINAL_ENV : '.env.local';
const local = envFile && fs.existsSync(envFile)
  ? fs
      .readFileSync(envFile, 'utf8')
      .match(/^GEMINI_API_KEY\s*=\s*([^\r\n]*)/m)?.[1]
      .trim()
      .replace(/^['"]|['"]$/g, '')
  : '';
const key = local || (!original && process.env.GEMINI_API_KEY);
if (!key) throw Error('Missing GEMINI_API_KEY');
const drafts = JSON.parse(
  fs.readFileSync('tmp/chat-reading-drafts.json', 'utf8')
);
const model = 'gemini-3.8-flash-tts';
const queue = drafts.filter(r => remaining || !assigned || assigned.has(r.id) === original).filter(
  (r) => !/[<>$\\]|そうしようるいのかず|ふのかず/.test(r.text)
);
const dir = 'tmp/chat-renders';
fs.mkdirSync(dir, { recursive: true });
const ledger = dir + '/split-costs.jsonl';
let estimated = fs.existsSync(ledger) ? fs.readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
  .reduce((sum,r)=>sum+(r.profile===profile?r.yen:0),0) : 0;
const limit = remaining ? Number(process.env.CHAT_ORIGINAL_TOTAL_YEN) : original ? 680 : 1700;
if (!Number.isFinite(limit) || limit <= 0) throw Error('Missing or invalid total budget');
let failures = 0,
  done = 0,
  cursor = 0;
function log(obj) {
  fs.appendFileSync(
    dir + '/events.jsonl',
    JSON.stringify({ at: new Date(), profile, ...obj }) + '\n'
  );
}
// Pace all workers together. A 429 pauses the entire queue.
let nextRequest=0, pauseUntil=0;
const spacing = remaining ? 8000 : original ? 12000 : 20000;
const batchSize = 20;

async function throttle() {
 while (failures < 12 && Math.max(nextRequest,pauseUntil)>Date.now()) {
   await wait(Math.min(5000, Math.max(nextRequest,pauseUntil)-Date.now()+5));
 }
 nextRequest=Date.now()+spacing;
}
async function worker() {
  while (cursor < queue.length && failures < 12) {
    const row = queue[cursor++],
      { id, i, voice, text, style } = row;
    const base =
      dir +
      '/' +
      createHash('sha256')
        .update(JSON.stringify([model, row]))
        .digest('hex');
    if (fs.existsSync(base + '.mp3')) continue;
    const path = 'public/audio/chat/' + id + '/' + i + '.mp3';
    if (fs.existsSync(path)) continue;
    try {
      if (!fs.existsSync(base + '.wav')) {
        if (assigned && estimated + 5 >= limit) {
          install();
          log({budgetPause:true,estimated});
          throw new Error('Estimated budget reached for ' + profile);
        }
        await throttle();
        if(failures>=12)break;
        const res = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/interactions',
          {
            method: 'POST',
            headers: {
              'x-goog-api-key': key,
              'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(120000),
            body: JSON.stringify({
              model,
              input: [
                {
                  type: 'user_input',
                  content: [
                    {
                      type: 'text',
                      text,
                      ...(style
                        ? { annotations: [{ type: 'speech_metadata', style }] }
                        : {}),
                    },
                  ],
                },
              ],
              response_format: { type: 'audio' },
              generation_config: { speech_config: [{ voice }] },
            }),
          }
        );
        const data = res.status === 429 ? await res.json().catch(() => ({})) : await res.json();
        const audio =
          data?.steps
            ?.filter((x) => x.type === 'model_output')
            .flatMap((x) => x.content)
            .find((x) => x.type === 'audio') || data?.output_audio;
        if (!audio?.data) {
          if ([401, 402, 403].includes(res.status)) failures = 12;
          if (res.status === 429) {
            const now = Date.now();
            const header = res.headers.get('retry-after')?.trim();
            const deadline = header && /^\d+(?:\.\d+)?$/.test(header)
              ? now + Number(header) * 1000 : Date.parse(header || '');
            const details = data?.error?.details;
            const delay = Array.isArray(details) && details.find(d => d?.retryDelay)?.retryDelay;
            const seconds = /^(\d+(?:\.\d+)?)s$/.exec(delay || '') ||
              /retry in (\d+(?:\.\d+)?)s\b/i.exec(data?.error?.message || '');
            const serverTime = Math.max(deadline || 0, seconds ? now + Number(seconds[1])*1000 : 0);
            pauseUntil = serverTime > now ? serverTime : now + 30*60000;
            const source = serverTime > now ? 'api' : 'fallback';
            cursor--;
            log({id,i,rateLimited:true,retryAt:pauseUntil,source});
            console.log(profile, '429', source, 'retry', new Date(pauseUntil).toISOString());
            continue;
          }
          throw Error(
            String(res.status) + ' ' + (data.error?.status || 'no audio')
          );
        }
        const wav = Buffer.from(audio.data, 'base64');
        if (assigned) {
          // Estimate with a margin for tax, currency and input tokenization.
          const seconds = wav.length / 48000;
          const rate = Date.now() >= Date.parse('2027-01-01T00:00:00+09:00') ? 2 : 1;
          const yen = rate * 190 * (seconds * 0.000225 + (text.length * 2 + (style?.length || 0) + 100) * 0.0000005);
          fs.appendFileSync(ledger, JSON.stringify({ profile, id, i, yen }) + '\n');
          estimated += yen;
        }
        fs.writeFileSync(base + '.wav', wav, {
          flag: 'wx',
        });
      }
      execFileSync('ffmpeg', [
        '-nostdin',
        '-loglevel',
        'error',
        '-i',
        base + '.wav',
        '-af',
        'loudnorm=I=-18:TP=-2:LRA=7',
        '-ar',
        '24000',
        '-ac',
        '1',
        '-b:a',
        '80k',
        '-y',
        base + '.part.mp3',
      ]);
      const duration = Number(
        execFileSync('ffprobe', [
          '-v',
          'error',
          '-show_entries',
          'format=duration',
          '-of',
          'csv=p=0',
          base + '.part.mp3',
        ])
      );
      if (!(duration > 0.32 && duration < Math.max(12, text.length * 0.65)))
        throw Error('duration ' + duration);
      fs.renameSync(base + '.part.mp3', base + '.mp3');
      log({ id, i, duration });
    } catch (e) {
      if (e.message.startsWith('Estimated budget')) throw e;
      failures++;
      log({ id, i, error: e.message.replaceAll(key, '').slice(0, 90) });
      continue;
    }
    done++;
    if (process.argv.includes('--one')) break;
    if (done === 2 || done % batchSize === 0) {
      console.log(done, 'generated');
      install();
      if (!remaining && done % batchSize === 0 && cursor < queue.length) await wait(300000);
    }
  }
}
function install() {
  execFileSync(process.execPath, ['--import','tsx','scripts/install-chat-readings.mjs'],{stdio:'inherit'});
  execFileSync(process.execPath, ['--import','tsx','scripts/verify-chat-audio.mjs'],{stdio:'inherit'});
  if (fs.existsSync('tmp/all-player.cjs')) execFileSync(process.execPath, ['tmp/all-player.cjs'],{stdio:'inherit'});
}
console.log(queue.length, 'eligible');
await worker();
install();
console.log({ done, failures });
if (failures) process.exitCode = 1;
