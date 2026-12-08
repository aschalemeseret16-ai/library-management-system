import { Navigate } from "react-router-dom";
import { getRole } from "../../utils/user";

function ProtectedRoute({ roles, children }) {
  const role = getRole();

  if (!roles.includes(role)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
