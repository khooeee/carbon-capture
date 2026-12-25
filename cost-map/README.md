# Cost map

A page where you change things like energy price, material life or uptime and see the cost of removing a ton of CO2 move.

It answers two questions:

- What makes each method expensive?
- Which single improvement cuts its cost the most?

## Run it

```bash
npm install
npm run dev     # opens the page
npm run check   # types, tests and build
```

## What it shows so far

2019 US dollars per net ton, at the starting settings. These are study estimates, not measured costs.

| Method | Now | Biggest single saving | With every best published value |
| --- | --- | --- | --- |
| Liquid solvent | $426 | Build cost, $143 | $151 |
| Solid sorbent | $634 | Power for fans, $152 | $203 |
| Mineral looping | $407 | Build cost, $95 | $231 |
| Rock weathering | $144 | CO2 removed per ton of rock, $60 | $81 |

- None of the three kinds of plant reaches $100, even with every best published value at once.
- Clean power is a must for solid sorbent. On average US grid power, this design emits more than it captures.
- Rock weathering looks cheapest, but its key number is the least certain. At the rate seen in a four-year US field trial, the same sums give about $480, and that leaves out full transport costs and measurement.

## How it works

Each method starts from one published study, on shared prices for power, gas, financing and storage. Changing a slider recalculates everything. Emissions are handled by dividing: a method that emits 0.2 tons per ton captured has to capture 1.25 to remove one.

The tests set each method to its study's own assumptions and check that the published result comes back: within 0.5% for the two NETL plants, inside the published ranges for mineral looping, and within 15% for rock weathering.

## Known gaps

- Methods come from different studies with different levels of optimism, so compare them loosely.
- The "best published values" come from different designs. One project may not reach all of them.
- Rock transport counts only fuel or power. The mill itself and the cost of proving removal are missing.
- No results from working plants yet. We only use figures we could read at the source.
- Nobody who runs a plant or a lab has checked this.

## Code map

- `src/data/`: one file per method, the shared prices, and the list of sources. Every starting value names its table or page.
- `src/model/`: the cost sums and the ranking of improvements. No page code.
- `src/ui/`: sliders, charts and styles.
- `test/reproducesStudies.test.ts`: checks against the published results.
