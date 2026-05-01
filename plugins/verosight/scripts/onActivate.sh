#!/bin/bash
# onActivate hook — fires when the Verosight plugin is activated

# Check if VEROSIGHT_API_KEY is set
if [ -z "$VEROSIGHT_API_KEY" ]; then
  echo "Verosight: API key not configured. Run 'verosight-setup' command to configure."
fi