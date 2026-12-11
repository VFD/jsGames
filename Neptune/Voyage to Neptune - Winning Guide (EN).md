
# Voyage to Neptune: Winning Guide

Original game: "Space Voyage to Neptune, 2100" by David H. Ahl, (c) 1986. This guide is based on the formulas in the original BASIC listing (lines 590 to 810). It was derived by reading the code, not by playing it, so please verify the figures in game.

## Goal

Reach Neptune in **2,220 days or fewer** to get the "Congratulations! Outstanding job!" message. At 100% engine efficiency the trip takes exactly 2,190 days (6 years). The best realistic strategy is to run the engines at the 104% efficiency cap on every segment and to pay for the fuel by selling breeder reactor cells.

## Key rules

Engine efficiency is `56 - 8 x segment + fuel / 40`, capped at 104%. At 104% on every segment, the trip takes about 2,103 days. This leaves roughly 117 days of margin against the 2,220-day threshold.

Breeder cells recycle spent fuel. Each cell used costs 5 lb of seed fuel and returns between 16 and 33 lb (24.5 lb on average), for a net gain of about 19.5 lb per cell per segment. The number of cells you may use is limited to the fuel burned divided by 20.

Cells are also a fuel reserve. A cell sells for 150 to 229 lb of fuel (about 190 lb on average), and at least 50 cells must remain. Starting with 120 cells, about 70 are sellable, which is roughly 13,000 lb of reserve. This is far more than the fuel you will be missing.

## Reference table

| Segment | From | Distance (M miles) | Solar share | Fuel to burn for 104% | Max cells usable | Days at 104% |
|---|---|---|---|---|---|---|
| 1 | Earth | 391 | 48% | 2,240 | 112 | 304 |
| 2 | Callisto | 403 | 40% | 2,560 | 128 | 314 |
| 3 | Titan | 446 | 32% | 2,880 | 144 | 347 |
| 4 | Alpha 1 | 447 | 24% | 3,200 | 160 | 348 |
| 5 | Ariel | 507 | 16% | 3,520 | 176 | 395 |
| 6 | Theta 2 | 507 | 8% | 3,840 | 192 | 395 |

## Procedure at each stop

Never buy cells: they do not pay for themselves over six segments. Follow these three steps instead.

1. Set the fuel to burn to the value in the table, which gives 104%. Set the number of cells to operate to the smaller of your current cell count and the table maximum.
2. Check that your available fuel covers the fuel burned plus 5 lb per operated cell. For example, on segment 2 with 118 cells you need 2,560 + 590 = 3,150 lb.
3. If you are short, sell just enough cells to cover the deficit. When the trade rate is high (above 200 lb per cell), sell a little more. When it is low (below 170), sell the strict minimum.

Prefer holding value as cells rather than as stored fuel, because stored fuel can decay while cells do not and keep producing.

## Typical walkthrough (average luck)

This assumes a yield of 24.5 lb per cell, a trade rate of 190 lb and no decay. Use it as a landmark, not as a script.

| Segment | Fuel before the stop | Cells sold | Cells operated | Fuel after the segment |
|---|---|---|---|---|
| 1 | 3,000 | 0 | 112 | ~2,940 |
| 2 | ~2,940 | 2 | 118 | ~3,065 |
| 3 | ~3,065 | 3 | 115 | ~3,000 |
| 4 | ~3,000 | 5 | 110 | ~2,890 |
| 5 | ~2,890 | 7 | 103 | ~2,710 |
| 6 | ~2,710 | 6 or more | 0 | arrival |

On the last segment, recycling no longer helps you win. Sell as many cells as needed (keeping at least 50) to reach 3,840 lb of fuel, and operate 0 cells.

## Random events to watch

The cell yield is drawn once per segment and applies to all cells. A bad draw of 16 lb can cost nearly 1,000 lb at once. If that happens, compensate by selling more cells at the next stop.

An engine malfunction occurs on about 10% of segments and cuts efficiency by 0 to 30%. It cannot be avoided, but the 117-day margin absorbs most cases. On segment 5, it holds as long as the reduction stays below roughly 23%. With this strategy, my estimate of the success rate is about 80% of games. This is an estimate, not a measurement.

## Trade-off: the return trip

With about 97 cells left on arrival, the game prints "chancy" for the return trip (the threshold is 105 cells). If you also want the "Very good" message, keep more cells, but the time target becomes harder to reach.

## Note on the original BASIC version

In the original listing, the `FUDCY` variable is never reset after a fuel decay event (lines 820 to 830). The same loss is subtracted again on later segments. If you play the BASIC version rather than the JavaScript remake, keep even less fuel in storage.

[EOF]
