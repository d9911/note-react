import { CREATE_POST, DELETE_POST, GET_POSTS } from '../constants/constants';

const initialState = [];// стартовый стейт для постов

const postReducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_POSTS: 
      return payload;
    case DELETE_POST:
      return state.filter((post) => post.id !== payload); // вернуть массив постов без поста с id = payload
    case CREATE_POST:
      return [...state, payload];
    default:
      return state;
  }
};

export default postReducer;
