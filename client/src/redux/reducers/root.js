import { combineReducers } from 'redux';
import postReducer from './post';
// import notesReduser from './notes';

const rootReducer = combineReducers({
  posts: postReducer,
  // notes: notesReduser,
});

export default rootReducer;
