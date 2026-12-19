# Runs a Python file under .claude/ with whichever Python works here: on the Windows desktop
# `python3` is a Microsoft Store placeholder and uv owns Python; cloud sessions have `python3` and
# no uv. Usage: sh .claude/run_python.sh hooks/compact_gate.py [args]. Stdin passes through.
file="$(dirname "$0")/$1"
shift
if command -v uv >/dev/null 2>&1; then
  exec uv run --no-project --quiet "$file" "$@"
fi
exec python3 "$file" "$@"
