import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";
import "./Auth.css";

export default function Signup() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
        email: "",
        fullName: "",
        dateOfBirth: "",
    });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function update(field) {
        return (e) => setForm({ ...form, [field]: e.target.value });
    }

    async function onSubmit(e) {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            const payload = {
                ...form,
                dateOfBirth: form.dateOfBirth || null,
            };
            await signup(payload);
            navigate("/", { replace: true });
        } catch (err) {
            setError(err.message || "Signup failed");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Create your account</h2>
                <p className="auth-subtitle">Join Reader's Stop in a few seconds</p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={onSubmit}>
                    <div className="auth-field">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            value={form.username}
                            onChange={update("username")}
                            autoComplete="username"
                            required
                        />
                    </div>
                    <div className="auth-field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={update("email")}
                            autoComplete="email"
                            required
                        />
                    </div>
                    <div className="auth-field">
                        <label htmlFor="fullName">Full name</label>
                        <input
                            id="fullName"
                            type="text"
                            value={form.fullName}
                            onChange={update("fullName")}
                            autoComplete="name"
                        />
                    </div>
                    <div className="auth-field">
                        <label htmlFor="dateOfBirth">Date of birth</label>
                        <input
                            id="dateOfBirth"
                            type="date"
                            value={form.dateOfBirth}
                            onChange={update("dateOfBirth")}
                        />
                    </div>
                    <div className="auth-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={form.password}
                            onChange={update("password")}
                            autoComplete="new-password"
                            minLength={6}
                            required
                        />
                    </div>
                    <button className="auth-submit" type="submit" disabled={submitting}>
                        {submitting ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}
