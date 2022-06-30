import { GET_NOTES, DELETE_NOTES, CREATE_NOTES } from '../constants/constants';
const notesReduser = (state = [], action) => {
  const {type, payload} = action;
  switch (type) {
    case GET_NOTES:
      return payload;
    case DELETE_NOTES:
      return state.filter(note => note.id !== payload);
    case CREATE_NOTES:
      return [...state, payload];
    default:
      return state;
  }
};
export default notesReduser;
