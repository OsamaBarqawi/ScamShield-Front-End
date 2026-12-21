
import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <main>
            <h1>ScamShield</h1>
            <p>Protect yourself from online scams and suspicious links.</p>

            <section>
                <h2>URL Scanner</h2>
                <p>Check website links and detect potential security threats.</p>
                <Link to="/url-scanner">Start Scanning</Link>
            </section>
        </main>
    );
};

export default HomePage;
