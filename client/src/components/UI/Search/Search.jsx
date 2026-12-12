import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styles from './Search.module.css';

function Search() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [value, setValue] = useState(q);

  useEffect(() => setValue(q), [q]);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(value.trim() ? `/post?q=${encodeURIComponent(value.trim())}` : '/post');
  };

  return (
    <form className={styles._search_div} onSubmit={handleSubmit} role="search">
      <input className={styles.search_input} type="search" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Search notes" aria-label="Search notes" />
      <button className={styles.search_btn} type="submit">Search</button>
    </form>
  );
}

export default Search;
