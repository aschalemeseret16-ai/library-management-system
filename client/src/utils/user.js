export const getUser = () => {
  const user = localStorage.getItem("user");

  if (!user) return null;

  return JSON.parse(user);
};

export const getRole = () => {
  const user = getUser();

  return user?.role;
};