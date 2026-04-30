import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = location.state?.from?.pathname || "/";

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    const body = {
      email: email.trim().toLowerCase(),
      password,
    };
    if (!body.email || !body.password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/login", body);
      if (!data?.success) {
        setError(data?.message || "Login failed.");
        return;
      }

      setAuth(data.data);
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Login</h1>
      <p className="text-slate-400 mb-6">Sign in to generate and view your images.</p>

      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-slate-100"
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-slate-100"
          disabled={loading}
        />
        {error ? (
          <p className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-red-200 text-sm">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="text-slate-400 text-sm mt-5">
        No account?{" "}
        <Link to="/register" className="text-violet-300 hover:text-violet-200">
          Create one
        </Link>
      </p>
    </div>
  );
}
