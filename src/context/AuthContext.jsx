import { useEffect, useState } from "react";
import { apiFetch, getStoredAuth, setStoredAuth } from "../api/client.js";
import { AuthContext } from "./authContextInstance.js";

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState(() => getStoredAuth());

    useEffect(() => {
        setStoredAuth(auth);
    }, [auth]);

    async function login(credentials) {
        const data = await apiFetch("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(credentials),
        });
        setAuth({ token: data.token, username: data.username, roles: data.roles });
        return data;
    }

    async function signup(payload) {
        const data = await apiFetch("/api/auth/signup", {
            method: "POST",
            body: JSON.stringify(payload),
        });
        setAuth({ token: data.token, username: data.username, roles: data.roles });
        return data;
    }

    function logout() {
        setAuth(null);
    }

    const value = {
        user: auth ? { username: auth.username, roles: auth.roles || [] } : null,
        token: auth?.token || null,
        login,
        signup,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
