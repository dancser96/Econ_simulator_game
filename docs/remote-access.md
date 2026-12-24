# Working on the game away from the desktop

**Status:** current. The deploy to GitHub Pages it mentions is built but has not succeeded yet: GitHub Pages is not switched on (`status.md`).
**Related:** [docs index](README.md), `../CLAUDE.md` → Git and environment.

GitHub is the source of truth. Whatever is not pushed does not exist for any other device.
There are three ways to keep working, and they behave differently.

| | Remote Control | Cloud session | Second laptop |
|---|---|---|---|
| Where Claude runs | On the desktop PC | On an Anthropic-hosted VM | On the laptop |
| Desktop must be on | Yes, awake and online | No | No |
| Starts from | The session open on the desktop | Whatever is on GitHub | Whatever is on GitHub |
| Sees local-only files | Yes | No | No |
| Work lands on | Wherever the desktop session pushes | A branch on GitHub | Wherever you push |
| Best for | Continuing the exact conversation you left | Starting a task from the phone, PC off | A real work session elsewhere |

All three need a paid Claude plan (Pro or above) and a claude.ai login. An API key is not enough.

## 1. Remote Control: drive the desktop session from the phone

The session keeps running on the desktop, with its files and tools. The phone is a remote screen.

**On the desktop (VS Code):**
1. Open the project and the Claude Code panel.
2. Type `/remote-control` (or `/rc`) in the prompt box. A **Remote Control** indicator appears in the footer.
3. Leave VS Code open. Stop Windows from sleeping: Settings → System → Power → *Screen, sleep and hibernate timeouts* → set sleep to **Never** while plugged in. The screen may turn off; the PC may not sleep.

**On the phone:**
1. Install the Claude app (iOS or Android) and sign in with the same account.
2. Tap **Code**. The desktop session is in the list. Open it and carry on.
3. No app? Open `claude.ai/code` in the phone browser instead.

**To have it always on:** in VS Code, open the Claude command menu → Settings → **Enable Remote Control for all sessions**. This is a per-machine setting; it cannot be switched on from the repo.

**Things to know:**
- If the PC sleeps or loses network, the session reconnects by itself once it is back.
- Permission prompts and questions wait for you. Other dialogs expire after about 5 minutes.
- One remote connection per session.
- VS Code shows no QR code. Find the session by name in the list instead.

## 2. Cloud session: no desktop needed

Claude clones the repo from GitHub into a fresh VM, works there, and pushes a branch.

**One-time setup:**
1. On any browser, open `claude.ai/code` and follow the onboarding. It asks you to install the **Claude GitHub App**; grant it access to `Econ_simulator_game`.
2. Leave the environment on its defaults: Node.js 22 and Python (with `pip`, `uv`, `pytest`) are pre-installed, and network access is limited to package registries and GitHub, which is all this project needs. The project asks for Node.js 26 (`package.json`); whether the VM's Node.js 22 runs it is untested.

**Each time:**
1. Open the Claude app → **Code** (or `claude.ai/code`), pick the repo, and describe the task.
2. Claude reads `CLAUDE.md` first, so it knows the rules and the current state.
3. When it finishes, the **Changes** card shows the diff. Create a pull request from there and merge it on GitHub (the GitHub mobile app works well for this). Merging to `main` triggers the deploy job, which publishes nothing until GitHub Pages is switched on (`status.md`).

**Things to know:**
- A cloud session only sees what is on GitHub. It does **not** see: the local `Democracy_4/` reference folder, Claude's per-machine memory, your personal `~/.claude` settings, or anything unpushed on the desktop.
- It pushes to a **branch**, not to `main`. The documentation describes branch pushes only, so assume a merge step is always needed.
- Repo-level configuration does carry over: `CLAUDE.md`, `.claude/settings.json`, `.claude/skills/`, `.claude/agents/`, `.mcp.json`. This is why project rules and tooling live in the repo and not in personal settings.
- Cloud usage counts against the same plan limits as local usage.

**Moving a cloud session to the desktop:** this needs the `claude` command-line tool, which is not installed on the desktop yet (only the VS Code extension is). Without it, just `git pull` the branch and start a new session; `CLAUDE.md` and the branch carry the state. With the CLI installed, `claude --teleport` pulls the conversation down as well.

## 3. Another laptop

**One-time setup:**
1. Install [Git](https://git-scm.com/downloads), [Node.js LTS](https://nodejs.org/), [VS Code](https://code.visualstudio.com/), and the [GitHub CLI](https://cli.github.com/).
2. In a terminal: `gh auth login` (choose GitHub.com, HTTPS, log in via browser).
3. Clone: `gh repo clone dancser96/Econ_simulator_game`
4. In VS Code, install the **Claude Code** extension, open the cloned folder, and sign in when prompted.
5. Run `npm ci` in the folder.

Optional, for the terminal tool:
- Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`
- macOS: `curl -fsSL https://claude.ai/install.sh | bash`
- Then run `claude` and follow the browser login.

**Each time:**
1. `git pull` before you start.
2. Work as usual.
3. Push when you are done (`git push`, or **Sync Changes** in VS Code). Check with `git status`: it should say *up to date with origin/main* and *nothing to commit*.

**Things to know:**
- Conversation history is stored per machine and does not sync. A new laptop starts a fresh conversation. This is fine: `CLAUDE.md` and `docs/` hold everything a new session needs, and that is the reason they must stay current.
- The desktop clone uses an SSH remote. The steps above use HTTPS through `gh`, which avoids creating an SSH key on the laptop.

## The rule that makes all of this work

Before switching device: **commit and push**. After switching: **pull**. If a session ever ends without pushing, the next device is working from stale code.

On the desktop and the laptop, Claude runs no git command that changes anything. Committing and pushing are your steps: in the VS Code Source Control panel, type a message, click **Commit**, then **Sync Changes**. In a terminal: `git add -A`, `git commit -m "message"`, `git push`. Claude lists the changed files at the end of each task.

A cloud session is different by nature: the only way its work can leave the VM is by pushing its own branch. It never touches `main`; you merge.

## Playtesting from the phone

This does not need Claude at all. Once GitHub Pages is set up (Settings → Pages → Source: "GitHub Actions") and the checks pass, every push to `main` publishes the game to a public URL. The address to expect is in [architecture](architecture.md#tooling) → Publishing.

---
*Sources: Claude Code documentation at `code.claude.com/docs` (pages: remote-control, claude-code-on-the-web, cloud-environments, setup, sessions, memory), read on 2026-12-18. Product details change; if a menu name here no longer matches, check those pages.*
