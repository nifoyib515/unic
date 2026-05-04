# Project

A simple static web application served via a local HTTP server on port 5000.

## Stack

- Plain HTML / CSS (no framework)
- Python `http.server` for local development

## Structure

- `index.html` — main entry point

## Running

The workflow runs:
```
python -m http.server 5000 --bind 0.0.0.0
```

## Deployment

Configured as a static site deployment with `publicDir = "."`.
