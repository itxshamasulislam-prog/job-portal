
export const initialState = {
  savedJobIds: [],
};

const jobReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_SAVED_JOBS":
      return {
        ...state,
        savedJobIds: action.payload,
      };

    case "TOGGLE_SAVE_JOB": {
      const isSaved = state.savedJobIds.includes(action.payload);

      return {
        ...state,
        savedJobIds: isSaved
          ? state.savedJobIds.filter(
              (id) => id !== action.payload
            )
          : [...state.savedJobIds, action.payload],
      };
    }

    case "CLEAR_SAVED_JOBS":
      return {
        ...state,
        savedJobIds: [],
      };

    default:
      return state;
  }
};

export default jobReducer;
