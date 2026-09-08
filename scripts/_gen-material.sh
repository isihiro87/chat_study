#!/usr/bin/env bash
# 教材画像を codex/image-2 で生成する。
# ⚠️ codex は「これから生成します」と述べただけで終わることがある（実測2回）。
#    ファイルの更新時刻を見て、変わっていなければ最大3回まで再実行する。
set -u
ROOT="C:/Users/user/projects/education-apps/marutto-study"
brief="$1"; out="$2"

# ⚠️ 生成前に文字を検査する。日本語のつもりの別言語（実例: темно緑 / потушить / 농민）が
#    画像に焼き込まれると目視でしか気づけず、配信後は差し替えが効かない。
#    ここで止めれば、無駄な生成もゼロで済む。
if ! node "$ROOT/scripts/_check-brief-charset.mjs" "$ROOT/docs/samples/briefs/$brief"; then
  echo "STOP $out（ブリーフに日本語以外の文字。生成していません）"
  exit 1
fi

before=$(stat -c %Y "$ROOT/docs/samples/$out" 2>/dev/null || echo 0)
for try in 1 2 3; do
  cat "$ROOT/docs/samples/briefs/$brief" \
    | codex exec --sandbox workspace-write --skip-git-repo-check -C "$ROOT" \
    > "/tmp/codex-${out%.png}-try$try.log" 2>&1
  after=$(stat -c %Y "$ROOT/docs/samples/$out" 2>/dev/null || echo 0)
  if [ "$after" != "$before" ]; then echo "OK   $out (試行$try)"; exit 0; fi
  echo "再試行 $out (試行$try で更新されず)"
done
echo "FAIL $out（3回とも生成されず）"
