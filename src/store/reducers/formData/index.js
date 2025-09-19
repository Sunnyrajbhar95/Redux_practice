
  const initialState={
    text:""
  }
export default function todoForm(state=initialState, action){
    const {type,payload}=action

   
     switch(type)
     {  

            case "TEXT":{
                   console.log(state)
                   return {
                    ...state,
                     text:payload
                   }
            }
            default:{
                    return state;
            }
     }
       
}

