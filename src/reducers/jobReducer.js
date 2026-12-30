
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
      const jobId = action.payload;

      const isAlreadySaved = state.savedJobIds.includes(jobId);

      return {
        ...state,
        savedJobIds: isAlreadySaved
          ? state.savedJobIds.filter((id) => id !== jobId)
          : [...state.savedJobIds, jobId],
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
