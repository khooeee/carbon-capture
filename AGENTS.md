# Carbon capture

A set of projects about removing CO2 from the air. Read [README.md](README.md) for the overall plan and what stage it is at.

## Layout

- Each project lives in its own top-level folder with its own `README.md`, code, data and checks. Don't share code between projects until two of them need it.
- `cost-map/`: a web page showing what each removal method costs per ton, and what would lower it. Its `README.md` has a code map. Check it with `npm run check`.
- [Research notes](research/README.md) cover the cost map and field trials. [Coatings](research/coatings.md) compares material durability and the budget for a passive collector.

When you add, rename or finish a project, update this list and the table in `README.md` in the same pull request.

## Rules for numbers

- Every figure needs a source: title, year, link, and the table or page it came from. Prefer the original study over news or blogs.
- Read the figure in the source itself. Never fill a gap from memory or from a search summary.
- If a value is our own assumption, label it as one and say why.
- Report cost per **net** ton: CO2 removed minus what the method itself emits. Say so when a source only gives gross tons.
- Tons are metric. Keep the source's dollar year next to the figure, and don't mix years without converting.
- Keep company claims, study estimates and measured results apart.
- Show ranges, not just a single value, when the source gives them.

## Writing

Plain words, for a curious reader who isn't a chemist. Explain a technical term the first time it appears.
