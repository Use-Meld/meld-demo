# Meld demo: see a red check in 2 minutes

A tiny task list (FastAPI backend + React frontend) with one pull request that breaks it.
The break looks harmless in review: the backend renames a field, every backend file is consistent,
and nothing fails until someone adds a task in the browser. [Meld](https://usemeld.dev) catches it
on the pull request and marks the check ✗.

**Just want to look?** Open [pull request #2](https://github.com/Use-Meld/meld-demo/pull/2) and its
**Meld** check. To see Meld run on your own copy, follow the steps below.

## Try it on your own fork

1. **Fork this repository.** On the fork page, untick **Copy the `main` branch only**, so the
   `rename-task-title-demo` branch comes with it.
2. **Sign in at [usemeld.dev](https://usemeld.dev)** with GitHub.
3. **Install Meld's GitHub App** on your account (the **Your account** button in Meld).
   Choose **Only select repositories** and pick your `meld-demo` fork.
4. **Connect the repository** in Meld: **Connect a repository** → `<your-username>/meld-demo`.
5. **Open the pull request** from the broken branch, inside your fork:
   `https://github.com/<your-username>/meld-demo/compare/main...rename-task-title-demo`
   → **Create pull request**. (Check that the base repository is your fork, not `Use-Meld/meld-demo`.)
6. **Watch the checks.** Within a minute the **Meld** check turns ✗. Open it to see the break,
   the exact lines, and a prompt you can hand to your coding agent.

## What the break is

The PR renames a task's `title` to `name` in the API (`api/app/schemas.py`), but the frontend
still sends `{ title }` to `POST /api/tasks` and shows `task.title`. Adding a task now fails
with a 422, and the list would show blank names. Meld reports **Contract changed: POST /api/tasks**,
points at the removed field in `api/app/schemas.py`, and lists the frontend lines that still use
`title` (`web/src/App.tsx`, `web/src/api.ts`).

## Run it locally

```bash
cd api
python -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload       # http://localhost:8000
```

```bash
cd web
npm install
npm run dev                                   # http://localhost:5173, proxies /api to :8000
```
