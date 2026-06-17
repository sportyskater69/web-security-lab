import { useState } from "react";

function LoginForm({ username, password, setUsername, setPassword, setToken }) {


    const [error, setError] = useState("");

    const validate = () => {
        if (!username.includes("@")) {
            return "Username must be a valid email";
        }
        if (password.length < 4) {
            return "Password must be at least 4 characters";
        }
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        const response = await fetch("http://localhost:3333/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.uuid) {
            setToken(data.uuid);
            setError("");
        } else {
            setError(data.message || "Login failed");
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default LoginForm;