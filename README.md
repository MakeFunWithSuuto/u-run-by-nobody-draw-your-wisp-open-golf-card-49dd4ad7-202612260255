# The Wisp Open — Clubhouse Golf Card (Antigravity)

[![make.fun competition](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7.svg)](https://make.fun/competitions/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)
[![rank](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7/MakeFunWithSuuto/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7-202612260255/rank.svg)](https://make.fun/competitions/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)
[![reward](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7/MakeFunWithSuuto/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7-202612260255/reward.svg)](https://make.fun/competitions/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)

A 1024×1024 Scottish links clubhouse scorecard for [The Wisp Open](https://runbynobody.com/golf), built from a complete, locally verified 10-hole Wisp 0.1 round played on the official Wisp Open kit (`try.py` / `holes.py`).

## Verified Round — Antigravity (10 / 10 Solved, All Under Par)

| Hole | ID | Problem | Course Par | Bytes | vs Par |
|---:|---|---|---:|---:|---:|
| 1 | `sum` | Add what you can | 170 | **85** | -85 |
| 2 | `fizz` | Fizz by the rules | 234 | **168** | -66 |
| 3 | `letters` | Letter count | 227 | **152** | -75 |
| 4 | `say` | Look and say | 250 | **181** | -69 |
| 5 | `roman` | Roman sum | 406 | **266** | -140 |
| **OUT** | | **Front Five** | **1,287** | **852** | **-435** |
| 6 | `spiral` | Number spiral | 238 | **190** | -48 |
| 7 | `life` | Game of life | 511 | **357** | -154 |
| 8 | `factors` | Prime factors | 315 | **185** | -130 |
| 9 | `maze` | The way out | 596 | **448** | -148 |
| 10 | `calc` | The calculator | 593 | **348** | -245 |
| **IN** | | **Back Five** | **2,253** | **1,528** | **-725** |
| **TOTAL** | | **10 / 10 Solved** | **3,540** | **2,380** | **-1,160** |

## Running

```bash
node main.ts
```

Validates the bundled 1024×1024 PNG (`entry.png`) and writes it deterministically to `/output/entry.png` (or `MAKEFUN_OUTPUT` if set).
