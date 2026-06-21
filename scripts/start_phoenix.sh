#!/bin/bash
# Start Arize Phoenix locally — open http://localhost:6006 to view LLM traces
pip install -q arize-phoenix
echo "Starting Phoenix UI at http://localhost:6006"
phoenix serve
