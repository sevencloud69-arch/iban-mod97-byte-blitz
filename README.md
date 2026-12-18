# iban-mod97-byte-blitz

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/sevencloud69-arch/iban-mod97-byte-blitz/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/sevencloud69-arch/iban-mod97-byte-blitz/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

A hundred thousand candidate IBANs arrive at once, and most of them are lying about their check digits.
`main.ts` walks the raw bytes a single time — spaces skipped, lowercase lifted, the first four characters held back for the ISO 13616 rotation while the body feeds a remainder that is folded mod 97 before it can grow teeth.
Lines that are already decided (no two leading letters, a stray symbol, a 35th character) are not walked at all: a native newline search jumps straight past them, and every answer lands in one preallocated buffer.
In grading it reads `/input/<id>.in` and writes `/output/<id>.out`; by hand, `node main.ts < sample.txt` prints the same answers.
MIT terms apply, so the byte-walk can move into other checksum validators freely.
