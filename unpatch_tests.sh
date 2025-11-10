#!/usr/bin/env bash
find vendor/express/test -type f -name "*.js" \
	-exec sed -i '/process\.cwd\(\).*unuse-patch\.js.*patchExpressModule(require("express"))/d' {} +
