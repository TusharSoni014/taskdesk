import Foundation

/// A Linear (or similar) issue key at the start or end of a task title ("LIN-39: rebase …", "Fix login (LIN-12)"):
/// the task list shows it as a badge next to the folder, not in the title. Same rules as web/issuekey.ts.
enum IssueKey {
    private static let key = "[A-Z][A-Z0-9]{1,6}-\\d{1,6}"
    private static let lead = try! NSRegularExpression(pattern: "^\\s*(?:\\[(\(key))\\]\\s*[:–—-]?|(\(key))\\s*[:–—-]?)\\s+(?=\\S)")
    private static let trail = try! NSRegularExpression(pattern: "\\s*[(\\[](\(key))[)\\]]\\s*$")
    /// Names of standards, hashes, models and the like written like a key ("UTF-8 decoding", "GPT-5 picker",
    /// "(RFC-9113)"): part of the title, not an issue. Same list as web/issuekey.ts NOT_KEYS.
    static let notKeys: Set<String> = ["AES", "ANSI", "COVID", "CVE", "CWE", "ECMA", "ES", "GPT", "HTTP", "IEC", "IEEE", "ISO", "MD", "MP", "PEP", "RFC", "RSA", "SHA", "SSL", "TLS", "UTF", "WCAG"]
    private static func isKey(_ key: String) -> Bool {
        !notKeys.contains(String(key.prefix { $0 != "-" }))
    }

    static func split(_ title: String) -> (title: String, key: String?) {
        let ns = title as NSString
        let all = NSRange(location: 0, length: ns.length)
        if let m = lead.firstMatch(in: title, range: all) {
            let r = m.range(at: 1).location != NSNotFound ? m.range(at: 1) : m.range(at: 2)
            let key = ns.substring(with: r)
            if isKey(key) { return (ns.substring(from: m.range.upperBound), key) }
        }
        if let m = trail.firstMatch(in: title, range: all), m.range.location > 0 {
            let key = ns.substring(with: m.range(at: 1))
            if isKey(key) { return (ns.substring(to: m.range.location), key) }
        }
        return (title, nil)
    }
}
