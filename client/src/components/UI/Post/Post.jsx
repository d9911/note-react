import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import './post.css';

function Post({ post, canDelete, handleDelete }) {
  return (
    <article className={`card tone-${post.id % 5}`}>
      <Link className="card-link" to={`/posts/${post.id}`}>
        <h3>{post.title}</h3>
        <p className="post-body">{post.body}</p>
        <small>{post.user?.name}, {new Date(post.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</small>
      </Link>
      {canDelete && (
        <button className="delete" type="button" onClick={() => handleDelete(post.id)} aria-label={`Delete “${post.title}”`}>
          Delete
        </button>
      )}
    </article>
  );
}

export default memo(Post);
