import api from '../../api';
import { CREATE_POST, DELETE_POST, GET_POSTS } from '../constants/constants';

export const getPosts = (data) => ({ type: GET_POSTS, payload: data }); // вывести
export const deletePost = (id) => ({ type: DELETE_POST, payload: id }); // удаление поста
export const createPost = (data) => ({ type: CREATE_POST, payload: data }); // создание поста

// получаем посты из базы данных (с поиском, начиная с offset)
export const getPostsThunk = ({ q = '', offset = 0, signal } = {}) => async (dispatch) => {
  const result = await api(`/posts?${new URLSearchParams({ q, offset })}`, { signal });
  dispatch(getPosts({ ...result, offset }));
};

export const deletePostThunk = (id) => async (dispatch) => {
  await api(`/posts/${id}`, { method: 'DELETE' }); // удаление поста на бекенде
  dispatch(deletePost(id)); // и на фронте
};

export const createPostThunk = (body) => async (dispatch) => {
  const result = await api('/posts', { method: 'POST', body }); // отправка данных на бекенд
  dispatch(createPost(result)); // передаем данные в редускт
};
