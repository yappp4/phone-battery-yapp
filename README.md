# phone-battery-yapp

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/yappp4/phone-battery-yapp/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/yappp4/phone-battery-yapp/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

A single deadpan line from a phone battery down to its last 3%,
delivering its verdict on the choices that got it there. Built for
the make.fun bounty "What Your Phone Battery Really Thinks of You
Wins".

## Run it

```sh
node main.ts
```

The program writes its one line (19 words, under the 25-word cap) to
`entry.txt` in the output directory named by `MAKEFUN_OUTPUT_DIR`,
falling back to an `output/` folder beside `main.ts`, and prints the
same line to stdout. No dependencies, no network.
