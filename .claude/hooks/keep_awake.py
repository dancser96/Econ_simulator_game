"""Keep Windows from sleeping for about an hour after the latest Claude tool call.

A sleeping PC stalls background agents and long runs. Claude Code runs this file as an async
`PreToolUse` hook before every tool call, so the fast path is one stat call: if the stamp file
is under five minutes old nothing else happens. Otherwise the stamp is refreshed and a detached
keeper process (this file with `--keep`) is started. The keeper asks Windows to stay awake and
exits by itself an hour after the stamp's last refresh. A lock file keeps it to one keeper.

Only the system is kept awake; the display may still turn off. A closed laptop lid still
sleeps the machine. On other platforms this does nothing.

Run: `sh .claude/run_python.sh hooks/keep_awake.py`. The hook input on stdin is not read.
"""

import subprocess
import sys
import tempfile
import time
from pathlib import Path

STAMP_REFRESH_SECONDS = 5 * 60  # a younger stamp means a keeper was started recently
AWAKE_SECONDS = 60 * 60  # how long after the last tool call the PC is kept awake
CHECK_SECONDS = 60  # how often the keeper looks at the stamp
ES_CONTINUOUS = 0x80000000
ES_SYSTEM_REQUIRED = 0x00000001
DETACHED_PROCESS = 0x00000008
CREATE_NEW_PROCESS_GROUP = 0x00000200

STAMP = Path(tempfile.gettempdir()) / "claude_keep_awake.stamp"
LOCK = Path(tempfile.gettempdir()) / "claude_keep_awake.lock"


def refresh_stamp() -> bool:
    """Touch the stamp and return True, unless it is under five minutes old (then False)."""
    if STAMP.exists() and time.time() - STAMP.stat().st_mtime < STAMP_REFRESH_SECONDS:
        return False
    STAMP.touch()
    return True


def start_keeper() -> None:
    """Start this file again with `--keep` as a background process that outlives the hook."""
    # The keeper must not hold the pipes the hook input and output travel on.
    subprocess.Popen(
        [sys.executable, __file__, "--keep"],
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP,
    )


def keep_awake() -> None:
    """Hold the no-sleep request while the stamp is under an hour old; one keeper at a time."""
    import ctypes
    import msvcrt

    with LOCK.open("a+b") as lock:
        try:
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
        except OSError:
            return  # another keeper holds the lock
        ctypes.windll.kernel32.SetThreadExecutionState(ES_CONTINUOUS | ES_SYSTEM_REQUIRED)
        # A stamp removed by a temp clean-up ends the keeper; the next tool call starts one.
        while STAMP.exists() and time.time() - STAMP.stat().st_mtime < AWAKE_SECONDS:
            time.sleep(CHECK_SECONDS)
        # Returning ends the thread's request; the lock goes with the file handle.


def main() -> int:
    """Start a keeper when none was started in the last five minutes; Windows only."""
    if sys.platform != "win32":
        return 0
    if "--keep" in sys.argv[1:]:
        keep_awake()
    elif refresh_stamp():
        start_keeper()
    return 0


if __name__ == "__main__":
    sys.exit(main())
