import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { UserContext } from '../../Context/User';
import './home.css';

function Home() {
  const { user } = useContext(UserContext);
  const [latest, setLatest] = useState([]);

  // на главной показываем три последние настоящие заметки
  useEffect(() => {
    api('/posts').then((data) => setLatest(data.items.slice(0, 3))).catch(console.error);
  }, []);

  return (
    <main className="home">
      <section>
        <h1>{user ? `Hi, ${user.name}. What is new?` : 'Stick your thoughts to the board'}</h1>
        <p>Write short notes, find them by any word and edit them later. Everyone can read a note, only its author can change it.</p>
        <div className="home-actions">
          <Link className="primary" to="/post">Open the board</Link>
          {!user && <Link className="secondary" to="/auth">Create account</Link>}
        </div>
      </section>
      <div className="stack">
        {latest.map((post) => (
          <Link key={post.id} className={`sticker tone-${post.id % 5}`} to={`/posts/${post.id}`}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Home;
