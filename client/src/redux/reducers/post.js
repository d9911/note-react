import { CREATE_POST, DELETE_POST, GET_POSTS } from '../constants/constants';

const initialState = { items: [], total: 0 };// стартовый стейт для постов

const postReducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_POSTS: {
      // первая страница заменяет список, следующие добавляются в конец
      const old = payload.page > 1 ? state.items : [];
      const ids = new Set(old.map((post) => post.id));
      return { items: [...old, ...payload.items.filter((post) => !ids.has(post.id))], total: payload.total };
    }
    case DELETE_POST:
      return { items: state.items.filter((post) => post.id !== payload), total: state.total - 1 };
    case CREATE_POST:
      return { items: [payload, ...state.items], total: state.total + 1 };
    default:
      return state;
  }
};

export default postReducer;
