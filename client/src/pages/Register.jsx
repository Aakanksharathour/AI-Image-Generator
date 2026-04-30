import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    const body = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    if (!body.name || !body.email || !body.password) {
      setError("Name, email, and password are required.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/register", body);
      if (!data?.success) {
        setError(data?.message || "Registration failed.");
        return;
      }

      setAuth(data.data);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
      <p className="text-slate-400 mb-6">Start generating private images in your own gallery.</p>

      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-slate-100"
          disabled={loading}
        />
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
          placeholder="Password (min 8 chars)"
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
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="text-slate-400 text-sm mt-5">
        Already have an account?{" "}
        <Link to="/login" className="text-violet-300 hover:text-violet-200">
          Login
        </Link>
      </p>
    </div>
  );
}
