import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext } from '../../../Context/User';

// Страница входа только для гостей
function AuthRoute({ children }) {
  const { user, loading } = useContext(UserContext);
  if (loading) return <p className="status">Loading…</p>;
  return user ? <Navigate to="/post" replace /> : <div>{children}</div>;
}

export default AuthRoute;
