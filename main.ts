// SPDX-License-Identifier: MIT
// Reverse every line of the input, code point by code point.
// Splitting and rejoining on '\n' preserves the line structure exactly:
// a trailing newline stays, a final partial line is still reversed,
// empty lines stay empty, and empty input gives empty output.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputName = readdirSync('/input').find((name) => name.endsWith('.in')) as string;
const text = readFileSync('/input/' + inputName, 'utf8');
const reversed = text
  .split('\n')
  .map((line) => [...line].reverse().join(''))
  .join('\n');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + inputName.slice(0, -3) + '.out', reversed);
