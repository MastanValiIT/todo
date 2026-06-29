import React, { useState } from 'react'

const Todo = () => {

    const[inputVal,setInputVal] = useState("")
    const[tasks,setTasks] = useState([])
    function handleInput(e){
        setInputVal(e.target.value)
    }
    function addTask(){
        if (inputVal.trim() === "") 
            return
        setTasks([...tasks,
            {
                text: inputVal,
                completed: false
            }
        ])
        setInputVal("")
    }
    function deleteTask(index){
        const updatedTasks = tasks.filter((_,i)=> i !== index )
        setTasks(updatedTasks)
    }
    function completeTask(index){
        const completedTasks = tasks.map((task,i)=>
            i === index? {...task, completed : !task.completed} : task
        )
        setTasks(completedTasks)
    }
    function styleCompleteTask(completed){
        return{
            textDecoration: completed ? "line-through" : "none",
            opacity: completed ? "0.5" : "1",
            transition: "all 0.3s ease"
        }
    }
  return (
    <div className='todo'>

       <h1>TODO</h1>
       <div className='input-box'>
            <input 
                type="text" 
                className="inputVal"
                placeholder='Enter a Task'
                value={inputVal}
                onChange={handleInput}
            />
            <button className="add" onClick={addTask}>
                Add
            </button>
       </div>
       <div className='border-line'></div>
        <ul className='task-list'>
            {
                tasks.map((ele,index)=>{
                    return(
                        <li key={index} className='task'>
                            <span style={styleCompleteTask(ele.completed)}>{ele.text}</span>
                        <div className='buttons'>
                            <button className='complete' onClick={()=>completeTask(index)}>
                                {ele.completed ? "None" : "Complete"}
                            </button>
                            <button className='delete' onClick={()=>deleteTask(index)}>Delete</button>
                        </div>
                        
                        </li>
                    )
                })
            }
        </ul>
    </div>
  )
}

export default Todo;