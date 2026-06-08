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
/planify in 10m every 1h max 5 "check the test results"
/planify list
/planify cancel <task-id>
/planify install-scheduler
/planify install-service
```

The `planify` tool supports `when`, `every`, `maxRuns`, `message`, and structured fields: `title`, `objective`, `context`, `steps`, and `acceptanceCriteria`.

## Use from the CLI

```bash
pi-planify add --session <file> --cwd <dir> --at "in 30m" --message "check the test results"
pi-planify add --session <file> --cwd <dir> --every 1h --max-runs 5 --message "check the test results"
pi-planify list
pi-planify cancel <task-id>
pi-planify run-due
pi-planify install-scheduler
pi-planify install-service
```

CLI tasks are headless. `run-due` delivers them with `pi --session <session-file> -p "<scheduled message>"`.

## Delivery and storage

Live tasks wait for the original session to reopen if it is closed at due time. Recurring tasks reschedule only after successful delivery. Claimed tasks are recovered after worker/session exits. Storage lives under `~/.pi/agent/planify/`.

## Develop

```bash
npm install
npm run typecheck
npm test
pi -e .
```
