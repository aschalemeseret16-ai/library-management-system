import { useAuth } from "../context/AuthContext";

export const useAuthRequired = () => {
  const { isAuthenticated, loading } = useAuth();
  return { isAuthenticated, loading };
};

export const useUserRole = () => {
  const { user, role } = useAuth();
  return { user, role };
};

export const useAuthActions = () => {
  const { login, logout } = useAuth();
  return { login, logout };
};
