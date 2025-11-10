#!/usr/bin/env bash
find vendor/express/test -type f -name "*.js" \
	-exec sed -i '1i\
require(process.cwd() + "../../../dist/unuse-patch.js").patchExpressModule(require("express"));\
' {} +
