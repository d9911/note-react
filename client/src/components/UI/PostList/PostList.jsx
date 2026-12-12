import React, { useState, useEffect, useCallback, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PostForm from '../PostForm/PostForm';
import Post from '../Post/Post';
import './postList.css';
import { UserContext } from '../../../Context/User';
import { createPostThunk, deletePostThunk, getPostsThunk } from '../../../redux/actions/post';

function PostList() {
  const { user } = useContext(UserContext); // контекст пользователя
  const dispatch = useDispatch(); // передаюм на  redux диспатчер
  const { items, total } = useSelector((state) => state.posts);
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [query, setQuery] = useState({ q, page: 1 });
  const [status, setStatus] = useState({ loading: true, error: '' });

  // новый поиск начинается с первой страницы
  if (query.q !== q) setQuery({ q, page: 1 });

  useEffect(() => {
    const controller = new AbortController();
    setStatus({ loading: true, error: '' });
    dispatch(getPostsThunk({ ...query, signal: controller.signal }))
      .then(() => setStatus({ loading: false, error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus({ loading: false, error: err.message });
      });
    return () => controller.abort();
  }, [dispatch, query]);

  const handleDelete = useCallback((id) => {
    if (!window.confirm('Delete this note?')) return;
    dispatch(deletePostThunk(id)).catch((err) => setStatus({ loading: false, error: err.message }));
  }, [dispatch]);

  return (
    <main className={user ? 'board board--write' : 'board'}>
      {user && <PostForm onSubmit={(note) => dispatch(createPostThunk(note))} />}
      <section>
        <div className="board-head">
          <h2>{q ? `Search: ${q}` : 'All notes'}</h2>
          <p>{total} {total === 1 ? 'note' : 'notes'}</p>
        </div>
        {status.error && <p className="error" role="alert">{status.error}</p>}
        <div className="post-list">
          {items.map((post) => (
            <Post key={post.id} post={post} canDelete={user?.id === post.user_id} handleDelete={handleDelete} />
          ))}
        </div>
        {status.loading && <p className="status">Loading…</p>}
        {!status.loading && !status.error && !items.length && (
          <p className="status">{q ? 'Nothing found. Try another word.' : 'The board is empty. Add the first note.'}</p>
        )}
        {!status.loading && items.length < total && (
          <div className="more">
            <button type="button" onClick={() => setQuery({ q, page: query.page + 1 })}>Show more</button>
          </div>
        )}
      </section>
    </main>
  );
}

export default PostList;
