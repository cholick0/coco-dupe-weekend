# Weekend Coco — inspired-by DIY perfume recipe

[![make.fun](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/cholick0/coco-dupe-weekend/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/cholick0/coco-dupe-weekend/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

Entry for the make.fun Coco Mademoiselle Copycat Perfume Recipe Contest:
one short DIY recipe for a homemade perfume inspired by the fragrance's
public notes (bergamot and sweet orange on top; rose, jasmine and lychee
in the heart; patchouli, vetiver, vanilla and white musk at the base).
An original inspired-by blend, not the commercial formula.

`main.ts` (Node 22, standard library only) writes the recipe to
`entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default
`/output`), validating the 1–800 character gate and the 40-drop total
before writing. Output is deterministic and byte-identical across runs.
