# Backend

Commands (PowerShell):
- Install deps: poetry install
- Run server:   poetry run python src/manage.py runserver
- Format:       poetry run black .
- Lint:         poetry run ruff check . --fix
- Types:        poetry run mypy .
- Tests:        poetry run pytest

# Backend (Django + DRF)

## Commands (PowerShell)

```powershell
cd backend
poetry install
poetry run python src/manage.py migrate
poetry run python src/manage.py createsuperuser
poetry run python src/manage.py runserver