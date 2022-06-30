import { CREATE_POST, DELETE_POST, GET_POSTS } from '../constants/constants';

export const getPosts = (data) => ({ type: GET_POSTS, payload: data }); // вывести
export const deletePost = (id) => ({ type: DELETE_POST, payload: id }); // удаление поста
export const createPost = (data) => ({ type: CREATE_POST, payload: data }); // создание поста

export const getPostsThunk = () => async (dispatch) => { // асинхронная фунция для пердачи данных в редускт
  const response = await fetch('/post'); // получаем данные из базы данных
  const result = await response.json();// преобразуем данные в json
  dispatch(getPosts(result)); // передаем данные в редускт
};

export const deletePostThunk = (id) => async (dispatch) => { // асинхронная фунция для пердачи данных в редускт
  const response = await fetch(`/post/${id}`, { method: 'delete' }); // удаление поста на бекенде
  if (response.status === 200) { // если ответ от сервера успешен
    dispatch(deletePost(id)); // передаем данные в редускт и удаление поста на фронте
  }
};

export const createPostThunk = (body) => async (dispatch) => {
  const response = await fetch(// отправка данных на бекенд
    '/post',
    {
      method: 'post',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify(body), // преобразуем данные в json
    },
  );
  const result = await response.json();// получаемые данные в json
  dispatch(createPost(result)); // передаем данные в редускт
};
