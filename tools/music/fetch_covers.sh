#!/bin/sh
# Copies the six cover tracks into music/covers/ for local builds. Not committed.
COVERS_SRC="${COVERS_SRC:?set COVERS_SRC to the folder holding the six cover files}"
cd "$(dirname "$0")/../.." || exit 1
mkdir -p music/covers
for t in day_one stay mountains no_time_for_caution detach cornfield_chase; do
 for e in webm m4a; do cp "$COVERS_SRC/$t.$e" "music/covers/$t.$e" || exit 1; done
done
echo "copied covers to music/covers"
