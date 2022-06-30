import React, {useState, useEffect, useCallback, useContext} from 'react';
import {Outlet} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import PostForm from '../PostForm/PostForm';
import Post from '../Post/Post';
import './postList.css';
import {UserContext} from '../../../Context/User';
import {
  deletePost,
  deletePostThunk,
  getPosts,
  getPostsThunk,
} from '../../../redux/actions/post';

function PostList() {
  const {user} = useContext(UserContext); // контекст пользователя
  const dispatch = useDispatch(); // передаюм на  redux диспатчер
  const posts = useSelector(state => state.posts); // получаем посты из стейта который обращяется к store

  useEffect(() => {
    // используется для получения постов один раз
    dispatch(getPostsThunk()); // рендер
  }, []);

  const handleDelete = useCallback(id => {
    // принимает с post
    dispatch(deletePostThunk(id)); // если он вернулся с изменение и его не стало он его удалит на фронте
  }, []);

  return (
    <div>
      {user && <PostForm />}
      <Outlet />
      <div className="post-list">
        <p>post count: {posts.length}</p>
        {posts.map(post => (
          <Post key={post.id} handleDelete={handleDelete} post={post} />
        ))}
      </div>
    </div>
  );
}

export default PostList;
