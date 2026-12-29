import { useEffect, useState } from "react";

function Navbar() {
    const [apiStatus, setApiStatus] = useState("Checking...");

    useEffect(() => {
        fetch("/api/health")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("API error");
                }
                return response.json();
            })
            .then(() => setApiStatus("API Connected"))
            .catch(() => setApiStatus("API Disconnected"));
    }, []);

    return (
        <nav>
            <h2>BlogCraft</h2>
            <span>{apiStatus}</span>
        </nav>
    );
}

export default Navbar;