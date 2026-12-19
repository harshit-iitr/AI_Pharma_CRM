export const getBasePath = () => {
  const path = window.location.pathname;
  if (path.startsWith('/oldnew/hisoft_f/frontend/pharma/dist')) return '/oldnew/hisoft_f/frontend/pharma/dist';
  if (path.startsWith('/pharma')) return '/pharma';
  return '';
};

export const appUrl = (routePath = '/') => {
  const base = getBasePath();
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${base}${clean}`;
};
