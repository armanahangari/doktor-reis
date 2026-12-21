#!/usr/bin/env node
import { spawn } from "node:child_process";
const args = process.argv.slice(2);
if (!args.length) process.exit(1);
const child = spawn(args[0], args.slice(1), {
  stdio: "inherit",
  shell: true,
  env: process.env,
});
child.on("exit", (code) => process.exit(code ?? 0));
