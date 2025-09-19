

export default function addTodoAction(todo){
     console.log(todo,"Hello sunny")
    return {
          type:"ADD",
          payload:todo
    }

}

export function addTodoActionDelay(todo)
{
     return function(dispatch){
           setTimeout(()=>{
              dispatch(addTodoAction(todo))
           },3000)
     }
}