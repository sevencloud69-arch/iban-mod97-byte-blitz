import fs from 'node:fs';

// One pass over the raw bytes. Spaces are skipped and a-z upper-cased as
// they arrive; the first four cleaned characters are held back (an IBAN
// moves them to the end) while the body feeds a running remainder that is
// reduced mod 97 whenever it passes 10^7, so no BigInt and no regex ever
// touch the hot path. A line whose first two cleaned characters are not
// both A-Z, a line with a character outside [A-Za-z0-9 ], and a line that
// grows past 34 cleaned characters are all decided on the spot: the rest
// of the line is skipped with a native newline search instead of being
// walked byte by byte. Answers are written into one preallocated buffer
// that only ever doubles, so a flood of empty lines cannot force a
// reallocation per answer.
function solve(buf) {
  const n = buf.length;
  let out = Buffer.allocUnsafe(Math.max(1024, n >> 1));
  let o = 0;
  let i = 0;
  while (i < n) {
    if (o + 16 > out.length) {
      const nb = Buffer.allocUnsafe(out.length * 2);
      out.copy(nb);
      out = nb;
    }
    let cnt = 0, c0 = 0, c1 = 0, f2 = 0, f3 = 0, rem = 0, bad = 0;
    while (i < n) {
      const b = buf[i++];
      if (b === 10) break;
      if (b === 32) continue;
      if (cnt >= 4) {
        if (b >= 48 && b <= 57) rem = rem * 10 + (b - 48);
        else if (b >= 65 && b <= 90) rem = rem * 100 + (b - 55);
        else if (b >= 97 && b <= 122) rem = rem * 100 + (b - 87);
        else {
          bad = 1;
          const e = buf.indexOf(10, i);
          i = e < 0 ? n : e + 1;
          cnt++;
          break;
        }
        if (rem > 1e7) rem %= 97;
        cnt++;
        if (cnt === 35) {
          bad = 1;
          const e = buf.indexOf(10, i);
          i = e < 0 ? n : e + 1;
          break;
        }
        continue;
      }
      let c = b;
      if (c >= 97 && c <= 122) c -= 32;
      if (cnt === 0) c0 = c;
      else if (cnt === 1) {
        c1 = c;
        if (c0 < 65 || c0 > 90 || c1 < 65 || c1 > 90) {
          cnt = 2;
          const e = buf.indexOf(10, i);
          i = e < 0 ? n : e + 1;
          break;
        }
      } else if (cnt === 2) f2 = c;
      else f3 = c;
      cnt++;
    }
    if (cnt < 2 || c0 < 65 || c0 > 90 || c1 < 65 || c1 > 90) {
      out[o++] = 88; out[o++] = 88; out[o++] = 32;
      out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65;
      out[o++] = 76; out[o++] = 73; out[o++] = 68; out[o++] = 10;
      continue;
    }
    let ok = !bad && cnt >= 15 && cnt <= 34 &&
      f2 >= 48 && f2 <= 57 && f3 >= 48 && f3 <= 57;
    if (ok) {
      rem = rem * 100 + (c0 - 55);
      if (rem > 1e7) rem %= 97;
      rem = rem * 100 + (c1 - 55);
      if (rem > 1e7) rem %= 97;
      rem = rem * 10 + (f2 - 48);
      rem = rem * 10 + (f3 - 48);
      ok = rem % 97 === 1;
    }
    out[o++] = c0; out[o++] = c1; out[o++] = 32;
    if (ok) {
      out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    } else {
      out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65;
      out[o++] = 76; out[o++] = 73; out[o++] = 68;
    }
    out[o++] = 10;
  }
  return out.subarray(0, o);
}

let names = null;
try { names = fs.readdirSync('/input'); } catch { names = null; }
if (names && names.length > 0) {
  const id = names[0].replace(/\.in$/, '');
  fs.writeFileSync('/output/' + id + '.out', solve(fs.readFileSync('/input/' + names[0])));
} else {
  process.stdout.write(solve(fs.readFileSync(0)));
}
