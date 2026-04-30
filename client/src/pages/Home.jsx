import { useState } from "react";
import { api } from "../api/axios.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setImageUrl(null);

    const trimmed = prompt.trim();
    if (!trimmed) {
      setError("Please enter a prompt.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/api/generate-image", {
        prompt: trimmed,
      });

      if (!data?.success) {
        setError(data?.message || "Generation failed.");
        return;
      }

      setImageUrl(data.data.imageUrl);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Create an image</h1>
      <p className="text-slate-400 mb-8">
        Describe what you want to see. Images are saved automatically and
        appear in the gallery.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
            Prompt
          </label>
          <textarea
            id="prompt"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A cozy cabin in a pine forest at golden hour, watercolor style"
            className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-y min-h-[120px]"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-colors"
        >
          {loading ? "Generating…" : "Generate image"}
        </button>
      </form>

      {error && (
        <div
          className="mt-6 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-red-200 text-sm"
          role="alert"
        >
          <p>{error}</p>
          {/billing|hard limit|quota|insufficient/i.test(error) && (
            <p className="mt-3 text-slate-300 text-xs leading-relaxed border-t border-red-500/20 pt-3">
              This comes from your OpenAI account, not this app. Open{" "}
              <a
                href="https://platform.openai.com/settings/organization/billing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 underline hover:text-violet-200"
              >
                Billing &amp; limits
              </a>{" "}
              to add funds, raise the monthly budget, or fix a payment issue, then try again.
            </p>
          )}
        </div>
      )}

      {loading && <LoadingSpinner />}

      {!loading && imageUrl && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-white mb-4">Result</h2>
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 shadow-xl shadow-violet-950/20">
            <img
              src={imageUrl}
              alt="Generated from your prompt"
              className="w-full h-auto max-h-[70vh] object-contain bg-black/20"
            />
          </div>
        </div>
      )}
    </div>
  );
}
