# Commands

**Status:** current. Every command that can be run in this repo.
**Related:** [docs index](README.md), [balance runs](balance-runs.md), [architecture](architecture.md), `../CLAUDE.md` → Git and environment.

## Play the game

| Command | What it does |
|---|---|
| `npm ci` | Install the packages; once, after cloning |
| `npm run dev` | Serve the game on this computer |
| `npm run dev:classic` | Same, opened in the look `classic` |
| `npm run dev:control` | Same, opened in the look `control` |
| `npm run dev:board` | Same, opened in the look `board` |
| `npm run build` | Build the game for publishing |

## Check the code

| Command | What it does |
|---|---|
| `npm run check` | Type check, lint, format check, all tests; needs Chrome |
| `npm run test:node` | Every test that needs no browser |
| `npm test` | All tests only |
| `npm run typecheck` | Type check only |
| `npm run lint` | TypeScript lint only |
| `npm run format:check` | Format check only |
| `npm run format` | Reformat the files (this changes them) |
| `npm run lint:py` | Python lint and format check |
| `npm run test:py` | Python tests of the balance harness |

## Play games without the screen

| Command | What it does |
|---|---|
| `npm run sim -- --scenario toyland --seed 1 --out runs/x.csv` | One game, written as CSV or JSON. Optional: `--turns 16`, `--actions a.json` |
| `npm run batch -- --scenario toyland --plans runs/plans.jsonl --out runs/results.csv` | Many games, one result row each. Optional: `--turns-out runs/turns.csv` |
| `npm run facts -- --scenario toyland --out runs/facts.json` | A scenario's policies, variables and effect strengths as JSON |

A line of `plans.jsonl`, for Toyland: `{"id":"nothing","path":"calm","actions":[]}`

## Balance harness

| Command | What it does |
|---|---|
| `uv run --locked balance/balance_run.py quick` | A quick balance run on Hungary |
| `uv run --locked balance/balance_run.py full` | The full balance run on Hungary |
| `uv run --locked balance/balance_run.py quick --scenario toyland --seed 2` | Another scenario or seed (defaults: `hungary`, `1`); works with `full` too |

## Notebooks

| Command or step | What it does |
|---|---|
| `uv sync` | Set up the Python packages; then open a notebook in VS Code and pick the `.venv` kernel |
| `uv run --locked --with jupyterlab jupyter lab balance/balance_report.ipynb` | The report of a balance run, in the browser |
| `uv run --locked --with jupyterlab jupyter lab balance/explore_run.ipynb` | One game in detail, in the browser |

## So that the first try works

- Run everything from the repo's root folder. In Git Bash, `cd /C/...` with a capital `C`.
- `python` is not on the path: use `uv run`.
- On Hungary the quick run takes 4 to 6 minutes and the full run about 33 minutes; both use every processor.
- Results go to `runs/`, which git ignores.
