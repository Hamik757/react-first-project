import { useState } from "react";

export const  ToDoList=()=> {
 const [tasks, setTasks] = useState([]);
 const [input, setInput] = useState('');

 const addTask = () => {
 setTasks([...tasks, { 
 id: Date.now(), 
 text: input, 
 complete: false 
 }]);
 setInput('');
 };

 const toggleComplete = (id) => {
 setTasks(tasks.map(task => 
 task.id === id 
 ? {...task, complete: !task.complete} 
 : task
 ));
 };

 const deleteTask = (id) => {
 setTasks(tasks.filter(task => task.id !== id));
 };
const handleInpuChange=(e)=>{
    setInput(e.target.value)
};
 return (
 <div>
    <h2>
        To Do List
    </h2>
    <input value={input} onChange={handleInpuChange} type="text"/>
    <button onClick={addTask}>ADD</button>
    <div>
        {tasks.map(item=><p key={item.id}>{item.text} </p>)}
    </div>
 </div>
 );
}