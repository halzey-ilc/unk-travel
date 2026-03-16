FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN pip install --no-cache-dir poetry==1.8.4

COPY pyproject.toml poetry.lock* /app/

RUN poetry config virtualenvs.create false \
    && poetry lock \
    && poetry install --no-interaction --no-ansi --only main

COPY src /app/src
COPY .env.example /app/.env.example

EXPOSE 8000

CMD ["gunicorn", "config.wsgi:application", "--chdir", "src", "--bind", "0.0.0.0:8000", "--workers", "3", "--timeout", "60"]