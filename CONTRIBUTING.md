# Contributing

## Local Development

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
pytest
```

## Pull Requests

- Keep changes focused.
- Add tests for behavior changes.
- Update `README.md` when public APIs, ports, or deployment steps change.
- Run `ruff check .`, `ruff format --check .`, and `pytest` before review.
