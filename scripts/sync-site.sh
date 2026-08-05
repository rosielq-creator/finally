#!/bin/sh
set -eu

mkdir -p public/site
cp index.html amber.html mario.html maya.html noah.html ooona.html \
  app.bundle.js v2.css profile.js styles.css public/site/
rm -rf public/site/assets
cp -R assets public/site/assets
