// A Linear (or similar) issue key at the start or end of a task title ("LIN-39: rebase …", "Fix login (LIN-12)"):
// the sidebar shows it as a badge next to the folder, not in the title text.

const LEAD = /^\s*(?:\[([A-Z][A-Z0-9]{1,6}-\d{1,6})\]\s*[:–—-]?|([A-Z][A-Z0-9]{1,6}-\d{1,6})\s*[:–—-]?)\s+(?=\S)/;
const TRAIL = /\s*[([]([A-Z][A-Z0-9]{1,6}-\d{1,6})[)\]]\s*$/;
/** Names of standards, hashes, models and the like that are written like a key ("UTF-8 decoding", "SHA-256 sums",
 *  "GPT-5 picker", "(RFC-9113)"): part of the title, not an issue. Same list in ios/Taskdesk/IssueKey.swift. */
export const NOT_KEYS = new Set(['AES', 'ANSI', 'COVID', 'CVE', 'CWE', 'ECMA', 'ES', 'GPT', 'HTTP', 'IEC', 'IEEE', 'ISO', 'MD', 'MP', 'PEP', 'RFC', 'RSA', 'SHA', 'SSL', 'TLS', 'UTF', 'WCAG']);
const isKey = (key: string) => !NOT_KEYS.has(key.slice(0, key.indexOf('-')));

export function splitIssueKey(title: string): { title: string; key?: string } {
  const lead = LEAD.exec(title);
  const leadKey = lead && (lead[1] ?? lead[2]);
  if (lead && leadKey && isKey(leadKey)) return { title: title.slice(lead[0].length), key: leadKey };
  const trail = TRAIL.exec(title);
  if (trail && trail.index > 0 && isKey(trail[1])) return { title: title.slice(0, trail.index), key: trail[1] };
  return { title };
}
