# Contributing to mindshelf

Thank you for helping. For anything large, please open an issue first.

## Branches

- `main`: released versions only
- `dev`: finished work waiting for the next release
- `feat/...`, `fix/...`, `ui/...`, `docs/...`, `chore/...`: one short-lived branch per change

Branch from `dev`, and open your pull request against `dev`.

## Commits

We use [Conventional Commits](https://www.conventionalcommits.org), one change per commit:

```
feat(tasks): add due dates
fix(auth): keep the session after a refresh
ui(shelf): slow the card animation
```

A bad message is refused when you commit.

## Before you open a pull request

```bash
npm run lint
npm test
npm run build
```

To run the account tests too, set `TEST_MONGODB_URI` to a database you can throw away.
**The tests delete every user in it.**