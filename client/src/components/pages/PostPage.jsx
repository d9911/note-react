import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../api';
import { UserContext } from '../../Context/User';
import PostForm from '../UI/PostForm/PostForm';
import './postPage.css';

function PostPage() {
  const { id } = useParams();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    api(`/posts/${id}`).then(setPost).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="status error">{error}</p>;
  if (!post) return <p className="status">Loading…</p>;

  const save = async (note) => {
    const saved = await api(`/posts/${id}`, { method: 'PUT', body: note });
    setPost({ ...post, ...saved, user: post.user });
    setEditing(false);
  };

  const remove = () => {
    if (!window.confirm('Delete this note?')) return;
    api(`/posts/${id}`, { method: 'DELETE' }).then(() => navigate('/post')).catch((err) => setError(err.message));
  };

  if (editing) return <PostForm initial={post} onSubmit={save} onCancel={() => setEditing(false)} />;

  return (
    <article className={`post-page tone-${post.id % 5}`}>
      <Link to="/post">Back to all notes</Link>
      <h1>{post.title}</h1>
      <small>{post.user?.name}, {new Date(post.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</small>
      <p>{post.body}</p>
      {user?.id === post.user_id && (
        <>
          <button type="button" className="primary" onClick={() => setEditing(true)}>Edit</button>
          <button type="button" onClick={remove}>Delete</button>
        </>
      )}
    </article>
  );
}

export default PostPage;
