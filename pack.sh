#!/usr/bin/env bash
# Builds dist/*.skill from skills/*
set -euo pipefail
cd "$(dirname "$0")"
diff -r -x course.json skills/metodychka-predmeta/assets skills/course-study-guide/assets
mkdir -p dist
for d in skills/*/; do
  n=$(basename "$d"); rm -f "dist/$n.skill"
  (cd skills && zip -qrX "../dist/$n.skill" "$n")
  echo "dist/$n.skill"
done
