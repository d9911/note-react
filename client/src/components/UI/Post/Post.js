import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import './post.css';

function Post({ post, handleDelete }) {
  const navigate = useNavigate();
  return post
    ? (
      <div className="card" onClick={() => navigate(`/posts/${post.id}`)}>
        <div>
          <h4>{post.title}</h4>
          <p className="post-body">{post.body}</p>
        </div>
        <div className="post-menu">
          <button
            className="post-button delete"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(post.id);
            }}
          >
            DEL
          </button>
        </div>
      </div>
    )
    : null;
}

export default memo(Post);
