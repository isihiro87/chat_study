// Read the frame count from the Xing/Info header of the project's MPEG Layer III recordings.
import fs from 'node:fs';
const clips = JSON.parse(
  fs.readFileSync('scripts/chat-recordings.json', 'utf8')
);
const times = {};
for (const { id, i } of clips) {
  const file = 'public/audio/chat/' + id + '/' + i + '.mp3';
  const buf = Buffer.alloc(4096);
  const fd = fs.openSync(file, 'r');
  try {
    fs.readSync(fd, buf, 0, buf.length, 0);
  } finally {
    fs.closeSync(fd);
  }
  const pos = buf.toString('latin1').search(/Info|Xing/);
  const start =
    buf.toString('ascii', 0, 3) === 'ID3'
      ? 10 + buf.subarray(6, 10).reduce((n, b) => n * 128 + b, 0)
      : 0;
  const version = (buf[start + 1] >> 3) & 3;
  const hz =
    [44100, 48000, 32000][(buf[start + 2] >> 2) & 3] /
    (version === 3 ? 1 : version === 2 ? 2 : 4);
  if (pos < 0 || !hz || !(buf.readUInt32BE(pos + 4) & 1)) throw Error(file);
  const duration =
    (buf.readUInt32BE(pos + 8) * (version === 3 ? 1152 : 576)) / hz;
  if (!(duration > 0 && duration < 180)) throw Error(file);
  (times[id] ??= {})[i] = Math.round(duration * 10) / 10;
}
fs.writeFileSync(
  'src/utils/recordingTimes.json',
  JSON.stringify(times, null, 1) + '\n'
);
console.log(Object.keys(times).length, clips.length);
