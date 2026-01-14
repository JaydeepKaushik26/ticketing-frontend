export const getRole = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('role');
};

export const requireRole = (allowedRoles: string[]) => {
  const role = getRole();
  return role && allowedRoles.includes(role);
};
