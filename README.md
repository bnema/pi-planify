# pi-planify

Schedule future messages back into Pi sessions.

## What it does

- Adds `/planify` commands for reminders and recurring follow-ups.
- Adds the `planify` tool so agents can schedule future work when asked.
- Delivers live reminders into the original open session.
- Provides a CLI worker for headless delivery.
- Stores tasks in a per-user queue under `~/.pi/agent/planify/`.

## Install

```bash
pi install git:github.com/bnema/pi-planify
```

## Use from Pi

```text
/planify in 30m "check the test results"
/planify every 1h "check the test results"
/planify list
/planify cancel <task-id>
/planify install-scheduler
```

## Use from the CLI

```bash
pi-planify add --session <file> --cwd <dir> --at "in 30m" --message "check the test results"
pi-planify run-due
pi-planify install-scheduler
```

## Develop

```bash
npm install
npm run typecheck
npm test
pi -e .
```
