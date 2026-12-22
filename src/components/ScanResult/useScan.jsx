import { useState } from "react";

export const useScan = (scan) => {
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const reset = () => {
        setResult(null);
        setError("");
    };

    const run = async (input) => {
        reset();
        setLoading(true);
        try {
            setResult(await scan(input));
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return { result, error, loading, run, reset, setError };
};