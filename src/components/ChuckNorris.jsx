import { useEffect, useState, useCallback } from "react";

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function ChuckNorris({ token, setToken }) {
    const [fact, setFact] = useState("");
    const [loading, setLoading] = useState(true);

    const getFact = useCallback(async () => {
        try {
            setLoading(true);

            await delay(500); //to show off loading!

            const response = await fetch("http://localhost:3333/fact", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();
            setFact(data.fact);

        } catch (err) {
            setFact("Failed to load fact");
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        getFact();
    }, [getFact]);


    const logout = async () => {
        await fetch("http://localhost:3333/logout", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setToken(null);
    };

    return (
        <div>
            <h2>Chuck Norris Fact</h2>

            {loading ? <div className="spinner"></div> : <p>{fact}</p>}

            <button onClick={getFact}>New Fact</button>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default ChuckNorris;