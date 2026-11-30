[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/ZhangHaozhi001/weirdest-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/ZhangHaozhi001/weirdest-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

# Defend Your Weirdest Food Combo in One Line

An entry for the make.fun bounty **Defend Your Weirdest Food Combo in One Line**
(u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870): one line
arguing the case for a food pairing most people would call strange.

`main.ts` (Node 22, built-in modules only, no network) writes the entry line
to `/output/entry.txt`:

> Chili crisp on ice cream is not arson, it is a rescue: the cold puts out the fire and leaves warm, crunchy evidence behind.

The defense argues from temperature: the cold of the ice cream puts out the
chili heat, and what survives is the warm crunch of the crisp. Before writing,
the program asserts the line is inside the competition's 1–199 character
gate, non-blank and pure ASCII; after writing, it reads the file back and
asserts the bytes match exactly, with no trailing newline.
