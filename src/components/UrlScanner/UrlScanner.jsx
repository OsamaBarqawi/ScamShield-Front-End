
import { useState } from "react";
import { scanUrl } from "../../services/UrlScannerServices";

    const UrlScanner = () => {
        const [url, setUrl] = useState("");
        const [result, setResult] = useState(null);
        const [loading, setLoading] = useState(false);

        const handleScan = async () => {
            if (!url.trim()) return;

            try {
                const parsedUrl = new URL(url);
                if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                    throw new Error("Invalid URL");
                }
            } catch {
                setResult({ error: "Please enter a valid URL." });
                return;
            }

            setLoading(true);
            setResult(null);

            try {
                const data = await scanUrl(url);
                setResult(data);
            } catch (error) {
                setResult({ error: "Error connecting to backend." });
            } finally {
                setLoading(false);
            }
        };

        return (
            <>
                <h2>URL Scanner</h2>
                <p>Check a website URL for potential security threats.</p>

                <section>
                    <label htmlFor="url">Website URL</label>
                    <br />

                    <input
                        id="url"
                        type="url"
                        placeholder="https://example.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleScan()}
                    />

                    <button onClick={handleScan} disabled={loading || !url.trim()}>
                        {loading ? "Scanning..." : "Scan"}
                    </button>
                </section>

                {result && (
                    <section>
                        <h3>Scan Results</h3>
                        {result.error ? (
                            <p>{result.error}</p>

                        ) : (

                            <>
                                {result.riskAssessment && (
                                    <div>
                                        <h4>Risk Assessment</h4>
                                        <p>Risk Score: {result.riskAssessment.score}/100</p>
                                        <p>Risk Level: {result.riskAssessment.riskLevel}</p>
                                        <p>{result.riskAssessment.explanation}</p>
                                    </div>
                                )}

                                <h4>Security Findings</h4>
                                {result.findings?.length > 0 ? (
                                    result.findings.map((finding, index) => (
                                        <article key={index}>
                                            <h5>{finding.title}</h5>
                                            <p>{finding.description}</p>
                                            <p>Severity: {finding.severity}</p>
                                            <p>Source: {finding.source}</p>
                                            <hr />
                                        </article>
                                    ))
                                ) : (

                                    <p>No findings returned.</p>
                                )}
                                
                            </>
                        )}
                    </section>
                )}
            </>
        );
    };

    export default UrlScanner;
