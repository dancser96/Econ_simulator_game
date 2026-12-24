/**
 * How the runner's commands end on an error.
 */

/** Runs a command; on an error the user gets the message, not a stack trace, and exit code 1. */
export function reportErrors(command: () => void): void {
  try {
    command();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
