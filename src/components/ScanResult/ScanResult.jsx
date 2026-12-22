import "./ScanResult.css";

const ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW", "INFORMATIONAL"];

const HEADLINES = {
    LOW: "No strong warning signs found",
    MEDIUM: "Be careful with this one",
    HIGH: "Likely a scam",
    CRITICAL: "Dangerous: do not open or reply",
};

const URL_REGEX = /https?:\/\/[^\s"<>]+?(?=\)?(?:\s|"|$))/g;

const shorten = (link) => {
    try {
        const { host, pathname } = new URL(link);
        const path = pathname.length > 30 ? `${pathname.slice(0, 30)}…` : pathname;
        
        return host + path;
    } catch {
        return link;
    }
};

// Merge findings that share the same title and severity.
const group = (findings) => {
    const groups = new Map();
    for (const f of findings) {
        const key = `${f.severity}|${f.title}`;
        if (!groups.has(key)) groups.set(key, { ...f, items: [] });
        groups.get(key).items.push(f.description);
    }
    return [...groups.values()].sort(
        (a, b) => ORDER.indexOf(a.severity) - ORDER.indexOf(b.severity)
    );
};

const aiStatus = (findings) => {
    const ai = findings.filter((f) => f.source === "AIScanner");
    if (ai.some((f) => f.title === "AI analysis unavailable")) return "AI analysis did not run";
    if (ai.length) return "AI analysis completed";
    return "No AI findings for this scan";
};

const ScanResult = ({ result, error }) => {
    if (error) return <p className="scan-error" role="alert">{error}</p>;
    if (!result) return null;

    const { riskAssessment, findings = [], scanType } = result;
    const level = riskAssessment?.riskLevel;

    return (
        <section className="scan-result">
            {riskAssessment && (
                <div className={`verdict ${level.toLowerCase()}`}>
                    <div className="score">
                        {riskAssessment.score}<small>/100</small>
                    </div>
                    <div>
                        <h3>{HEADLINES[level]}</h3>
                        <p>Risk level: {level.toLowerCase()}</p>
                        {(scanType === "SMS" || scanType === "EMAIL") && <p>{aiStatus(findings)}</p>}
                    </div>
                    <meter min="0" max="100" value={riskAssessment.score} aria-label="Risk score" />
                </div>
            )}

            {group(findings).map((g) => (
                <details key={`${g.severity}|${g.title}`} open={g.severity !== "INFORMATIONAL"}>
                    <summary>
                        <span className={`tag ${g.severity.toLowerCase()}`}>{g.severity.toLowerCase()}</span>
                        <span dir="auto">{g.title}</span>
                        {g.items.length > 1 && <span className="count">× {g.items.length}</span>}
                    </summary>
                    <ul>
                        {g.items.map((text, i) => (
                            <li key={i} dir="auto" title={text}>
                                {text.replace(URL_REGEX, shorten)}
                            </li>
                        ))}
                    </ul>
                </details>
            ))}
        </section>
    );
};

export default ScanResult;