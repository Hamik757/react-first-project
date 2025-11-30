// import { useState, useEffect } from "react";

import HomePage from "./containers/HomePage"

// function App() {
//   const [newTask, setNewTask] = useState("");
//   const [tasks, setTasks] = useState([]);

  
//   useEffect(() => {
//     const savedTasks = JSON.parse(localStorage.getItem("tasks"));
//     if (savedTasks) {
//       setTasks(savedTasks);
//     }
//   }, []);

  
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);

  
//   const addTask = () => {
//     if (newTask.trim() === "") return;
//     const newItem = { id: Date.now(), text: newTask, completed: false };
//     setTasks([...tasks, newItem]);
//     setNewTask("");
//   };

  
//   const toggleComplete = (id) => {
//     setTasks(
//       tasks.map((task) =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };


//   const deleteTask = (id) => {
//     setTasks(tasks.filter((task) => task.id !== id));
//   };

  
//   const completedCount = tasks.filter((task) => task.completed).length;

//   return (
//     <div style={styles.container}>
//       <h1>📝 ToDo List</h1>

//       <div style={styles.inputContainer}>
//         <input
//           type="text"
//           value={newTask}
//           onChange={(e) => setNewTask(e.target.value)}
//           placeholder="Գրի՛ր նոր task..."
//           style={styles.input}
//         />
//         <button onClick={addTask} style={styles.addButton}>
//           Add
//         </button>
//       </div>

//       <ul style={styles.list}>
//         {tasks.map((task) => (
//           <li key={task.id} style={styles.listItem}>
//             <span
//               onClick={() => toggleComplete(task.id)}
//               style={{
//                 ...styles.text,
//                 textDecoration: task.completed ? "line-through" : "none",
//                 color: task.completed ? "gray" : "black",
//               }}
//             >
//               {task.text}
//             </span>
//             <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>
             
//             </button>
//           </li>
//         ))}
//       </ul>

//       <p>
//         {completedCount} / {tasks.length}
//       </p>
//     </div>
//   );
// }
// const styles = {
//   container: {
//     maxWidth: "400px",
//     margin: "40px auto",
//     textAlign: "center",
//     background: "#f5f5f5",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
//   },
//   inputContainer: {
//     display: "flex",
//     justifyContent: "center",
//     gap: "10px",
//     marginBottom: "20px",
//   },
//   input: {
//     padding: "8px",
//     width: "70%",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//   },
//   addButton: {
//     padding: "8px 12px",
//     border: "none",
//     background: "#007bff",
//     color: "white",
//     borderRadius: "5px",
//     cursor: "pointer",
//   },
//   list: {
//     listStyle: "none",
//     padding: 0,
//   },
//   listItem: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     background: "white",
//     marginBottom: "8px",
//     padding: "8px",
//     borderRadius: "5px",
//   },
//   text: {
//     cursor: "pointer",
//   },
//   deleteBtn: {
//     background: "transparent",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "18px",
//   },
// };

// export default App;


// const App =()=>{
// return <HomePage/>

// }

// export default App;

import { NavLink, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/posts">Posts</NavLink>
      </nav>

      <Outlet />
    </div>
  );
}