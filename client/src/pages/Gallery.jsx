import { useEffect, useState } from "react";
import { api } from "../api/axios.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setError(null);
      setLoading(true);
      try {
        const { data } = await api.get("/api/images");
        if (!cancelled) {
          if (!data?.success) {
            setError(data?.message || "Could not load gallery.");
            setImages([]);
          } else {
            setImages(data.data || []);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Failed to load images."
          );
          setImages([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Gallery</h1>
      <p className="text-slate-400 mb-8">
        All generated images, newest first.
      </p>

      {error && (
        <div
          className="mb-6 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-red-200 text-sm"
          role="alert"
        >
          {error}
        </div>
      )}

      {loading && <LoadingSpinner label="Loading gallery…" />}

      {!loading && !error && images.length === 0 && (
        <p className="text-slate-500 text-center py-16">
          No images yet. Generate one from the home page.
        </p>
      )}

      {!loading && images.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item) => (
            <li
              key={item.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden shadow-lg hover:border-slate-700 transition-colors"
            >
              <div className="aspect-square bg-black/30">
                <img
                  src={item.imageUrl}
                  alt={item.prompt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-300 line-clamp-3">{item.prompt}</p>
                {item.createdAt && (
                  <p className="text-xs text-slate-500 mt-2">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
