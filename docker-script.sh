#!/usr/bin/env bash
set -euo pipefail

echo "Listing all files in the repository:"
find . -type f

echo "Running ShellCheck on all .sh files (if available)..."
if command -v shellcheck >/dev/null 2>&1; then
  find . -type f -name '*.sh' -exec shellcheck {} +
else
  echo "ShellCheck not installed; skipping shell script linting."
fi

if [[ -f Gemfile ]]; then
  echo "Running Ruby tests..."
  bundle install
  bundle exec rake test || bundle exec rspec
fi

if [[ -f package.json ]]; then
  echo "Running JavaScript tests..."
  npm install
  npm test
fi

echo "All checks completed."
