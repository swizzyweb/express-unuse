#!/usr/bin/env bash

# Using a submodule (recommended):
git submodule add --depth=1 https://github.com/expressjs/express.git vendor/express

# If you prefer a one-off copy instead:
# git clone --depth=1 https://github.com/expressjs/express.git /tmp/express
# mkdir -p vendor && rsync -a --delete /tmp/express/ vendor/express/ --exclude .git
