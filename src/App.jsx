import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./components/HomePage/HomePage";
import UrlScanner from "./components/UrlScanner/UrlScanner";
import EmailScanner from "./components/EmailScanner/EmailScanner";
import SmsScanner from "./components/SmsScanner/SmsScanner";
import QrScanner from "./components/QrScanner/QrScanner";

const App = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/url-scanner" element={<UrlScanner />} />
            <Route path="/email-scanner" element={<EmailScanner />} />
            <Route path="/sms-scanner" element={<SmsScanner />} />
            <Route path="/qr-scanner" element={<QrScanner />} />
        </Routes>
    </BrowserRouter>
);

export default App;