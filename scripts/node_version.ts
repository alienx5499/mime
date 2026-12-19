export const MIN_NODE_MAJOR = 24;

/**
 * Returns an error message if `version` (e.g. "24.1.0") is older than the
 * minimum supported Node major version, otherwise null.
 */
export function nodeVersionError(
  version: string,
  minMajor: number = MIN_NODE_MAJOR,
): string | null {
  const [major] = version.split('.').map(Number);
  if (major >= minMajor) return null;

  return `Node ${minMajor}+ is required to run this script. 'Looks like you're running ${version}`;
}
