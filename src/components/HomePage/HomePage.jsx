import { Link } from "react-router-dom";

const scanners = [
    ["URL Scanner", "Check website links and detect potential security threats.", "/url-scanner"],
    ["Email Scanner", "Upload email files to check for potential phishing and security threats.", "/email-scanner"],
    ["Message Scanner", "Paste a text message to check it for scam signs.", "/sms-scanner"],
    ["QR Code Scanner", "Upload a QR code image to check where it leads.", "/qr-scanner"],
];

const HomePage = () => (
    <main>
        <h1>ScamShield</h1>
        <p>Protect yourself from online scams and suspicious links.</p>

        {scanners.map(([title, text, path]) => (
            <section key={path}>
                <h2>{title}</h2>
                <p>{text}</p>
                <Link to={path}>Start Scanning</Link>
            </section>
        ))}
    </main>
);

export default HomePage;