import { createContext, useState, useEffect } from 'react';
import api from '../api';

export const UserContext = createContext();

function UserContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/auth')
      .then(setUser)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => api('/logout', { method: 'POST' })
    .then(() => setUser(null))
    .catch(console.error);

  // ошибку показывает форма
  const handleAuth = (loginToggle, body) => api(loginToggle ? '/login' : '/register', { method: 'POST', body })
    .then(setUser);

  return (
    <UserContext.Provider value={{ user, handleAuth, handleLogout, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContextProvider;
