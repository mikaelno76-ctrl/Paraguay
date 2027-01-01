#!/usr/bin/env bash
# Bygger spelsidan: allt spelet behöver när det körs, och inget annat.
# Planer, manus, prov och verktyg stannar i repot och följer inte med ut på nätet.
#   bash verktyg/webbsida.sh /tmp/sida
set -euo pipefail
cd "$(dirname "$0")/.."
ut="${1:?Ange en tom mapp, till exempel /tmp/sida}"
mkdir -p "$ut"
if [ -n "$(ls -A "$ut")" ]; then echo "Mappen $ut är inte tom" >&2; exit 1; fi

# Det här stannar hemma. En ny mapp i rotmappen följer med ut om den inte läggs till här.
git archive --format=tar HEAD -- . \
  ':(exclude).github' ':(exclude).gitignore' ':(exclude)docs' ':(exclude)arkiv' ':(exclude)test' \
  ':(exclude)tts' ':(exclude)verktyg' ':(exclude)sprak' ':(exclude,glob)**/*.md' | tar -x -C "$ut"
touch "$ut/.nojekyll"

# Hellre ingen ny sida än en trasig eller en som berättar för mycket
for f in index.html falttag.html js es/js en/js ljud maps portraits assets; do
  [ -e "$ut/$f" ] || { echo "Saknas på spelsidan: $f" >&2; exit 1; }
done
for f in docs arkiv test tts verktyg sprak .github; do
  [ ! -e "$ut/$f" ] || { echo "Ska inte ligga på spelsidan: $f" >&2; exit 1; }
done
if find "$ut" -name '*.md' | grep -q .; then echo "Dokument på spelsidan" >&2; exit 1; fi
echo "Spelsidan klar: $(find "$ut" -type f | wc -l) filer, $(du -sh "$ut" | cut -f1)"
