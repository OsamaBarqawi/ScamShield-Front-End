
import { BrowserRouter, Routes, Route } from "react-router-dom";
import URLScanner from "./components/UrlScanner/UrlScanner";
import HomePage from "./components/HomePage/HomePage";







const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Landing Page */}
                <Route 
                    path="/" 
                    element={<HomePage 
                    
                    />} 
                /> 

                {/* URL Scanner Page */}
                <Route 
                    path="/url-scanner" 
                    element={<URLScanner 

                    />} 
                />

            </Routes>
        </BrowserRouter>
    );
}


export default App;
