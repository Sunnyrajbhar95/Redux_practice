import { useDispatch, useSelector } from "react-redux";
import addTodoAction from "./store/actions/todo";
import todoFormAction from "./store/actions/form";
import {addTodoActionDelay} from "./store/actions/todo"

function App() {
  const dispatch = useDispatch();

  const data=useSelector((state)=>{
        return state.addTodoReducers.todo
  })

  const text=useSelector((state)=>{
      
        return state.todoForm.text
  })
  const addTodo = () => {
    dispatch(addTodoActionDelay(text));
  };

  const handleInput=(e)=>{
       dispatch(todoFormAction(e.target.value))
  }
  return (
    <>

        <div>
            <input type="text" placeholder="Please inter todo" onChange={handleInput} />
        </div>
      <button onClick={addTodo}>Add Todo</button>
      {
           data.map((res,index)=>(
              <div key={index}>{res}</div>
           ))
      }
    </>
  );
}

export default App;
