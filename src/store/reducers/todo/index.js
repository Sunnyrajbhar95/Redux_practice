const initialState = {
  todo: [],
};
export default function addTodoReducers(state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case "ADD": {
      return {
        ...state,
        todo: [payload, ...state.todo],
      };
    }

    default: {
      return state;
    }
  }
}
