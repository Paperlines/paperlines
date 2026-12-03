#!/bin/sh
# Assemble the GitHub Pages site into site-dist/: site/ plus the README screenshots and logo.
set -eu
cd "$(dirname "$0")/.."
rm -rf site-dist
mkdir -p site-dist/assets
cp -R site/. site-dist/
cp docs/assets/readme/*.png site-dist/assets/
cp src/assets/logo-64.png src/assets/logo-128.png site-dist/assets/
touch site-dist/.nojekyll
