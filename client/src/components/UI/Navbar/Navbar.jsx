import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Search from '../Search/Search';
import { UserContext } from '../../../Context/User';
import styles from './Navbar.module.css';

function Navbar() {
  const { user, handleLogout } = useContext(UserContext);
  const link = ({ isActive }) => (isActive ? `${styles.text} ${styles.active}` : styles.text);
  return (
    <header className={styles.nav_div}>
      <Link className={styles.logo} to="/">Notes</Link>
      <nav className={styles.home_div}>
        <NavLink className={link} to="/post">All notes</NavLink>
        {user ? (
          <button className={styles.logout_btn} type="button" onClick={handleLogout}>
            Log out {user.name}
          </button>
        ) : <NavLink className={link} to="/auth">Sign in</NavLink>}
      </nav>
      <Search />
    </header>
  );
}

export default Navbar;
