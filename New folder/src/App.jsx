import React from 'react'
import { useState } from 'react'
const App = () => {
      const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);


    function handleChangeTask(val)  {
        setTask([val.target.value])
        
    }
    function handleSubmitTask(){
                console.log({task})
                if(task.trim() == "") return
                setTasks([...tasks, task])
                setTask('')

    }
    
    
  return (
    <div>
        
            <input type="text"   value={task} onChange ={handleChangeTask}  />
            <button onClick={handleSubmitTask}>Submit</button>
             <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
            
        
    </div>
  )
}

export default App