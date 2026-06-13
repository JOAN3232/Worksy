import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const getHomeRoute = (role) => {
  if (role === "artisan") return "/artisan";
  return "/customer";
};

const ProtectedRoute = ({ children, role }) => {
  const { user, token, authReady } = useAuth();

  if (!authReady) {
    return null;
  }

  if (!user || !token) {
    return <Navigate to="/" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to={getHomeRoute(user.role)} replace />;
  }

  return children;
};

export const PublicOnlyRoute = ({ children }) => {
  const { user, token, authReady } = useAuth();

  if (!authReady) {
    return null;
  }

  if (user && token) {
    return <Navigate to={getHomeRoute(user.role)} replace />;
  }

  return children;
};

export default ProtectedRoute;
