import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loadingUser } = useAuth();
  const location = useLocation();

  if (loadingUser) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 text-slate-300">
        Checking session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
