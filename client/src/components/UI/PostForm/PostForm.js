import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPost, createPostThunk } from '../../../redux/actions/post';
import './postForm.css';

function PostForm({ setPostList }) {
  const [form, setForm] = useState({}); // то что прокинеттся на сервер
  const dispatch = useDispatch();// то что прокинется в redux
  const handleSubmit = (e) => {
    e.preventDefault();// отменяет дефолтное поведение браузера
    dispatch(createPostThunk(form)); // передаём то что написали в форме
    setForm({});// очищяет state
    e.target.reset();// очищаем форму input ???
  };

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value })); // добавляем в state новое значение

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <input type="text" value={form.title || ''} name="title" onChange={handleChange} placeholder="Title... " />
      <textarea value={form.body || ''} name="body" onChange={handleChange} placeholder="Your post..." />
      <button type="submit">Submit</button>
    </form>
  );
}//---------------------/\где ловится событие кнопки---------

export default PostForm;
