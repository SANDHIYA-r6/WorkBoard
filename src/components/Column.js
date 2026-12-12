import react from 'react';
import{ useState } from 'react';
import TaskCard from './TaskCard.js';
import './TaskCard.css';


const Column = (props) =>
{
    const[isEditing, setIsEditing] = useState(false);
    const[updatedTitle, setUpdatedTitle] = useState(props.title); 
    const [showForm, setShowForm] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [tasks, setTasks] = useState([]);
    const[newTaskDescription, setNewTaskDescription] = useState("");
    const [newTaskPriority, setNewTaskPriority] = useState("Medium");
    const [selectedtask, setSelectedTask] = useState(null);
    return(
        <div className="column">
            {isEditing ? (
                <input 
                    type="text"
                    value={updatedTitle}
                    onChange={(e) => setUpdatedTitle(e.target.value)}
                    onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        setIsEditing(false);
    }
}}
                />
            ) : (
                <h4  className="column-title" onClick={() => setIsEditing(true)}>
                    {updatedTitle}
                </h4>
            )}

            

        <div className="task-list">
            {tasks.map((task, index) => (
                <TaskCard 
                  key={index}
                  title={task.title}
                  description={task.description}
                  priority={task.priority}
                  onClick={() => setSelectedTask(task)}
                  />
            ))}
        </div>

        {selectedtask && (
            <div className="task-details">
                <h3>{selectedtask.title}</h3>
                <p>{selectedtask.description}</p>
                <span className={`priority-tag ${selectedtask.priority.toLowerCase()}`}>
                    {selectedtask.priority}
                </span>
            </div>
        )}

        {showForm ? (
            <div className="add-task-form">
                <input className="task-input"
                    type="text"
                    placeholder="Enter a title"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <textarea
                    className="task-description"
                    placeholder="Enter task description"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                    />
                <select
                    className="task-priority"
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
                <div className="task-form-buttons">
                    <button className="add-button"
                        onClick={() => {
                            if (newTaskTitle.trim() !== "") {
                                const newTask = {
                                    title: newTaskTitle,
                                    description: newTaskDescription,
                                    priority: newTaskPriority
                                };
                                setTasks([...tasks, newTask]);
                                setShowForm(false);
                                setNewTaskTitle("");
                                setNewTaskDescription("");
                                setNewTaskPriority("Medium");   

                            }
                        }}
                    >
                        Add Task
                    </button>
              

               
                <button className="cancel-button"
                 onClick={() =>
                  setShowForm(false)}>
                    ✕
                </button>
              </div>
            </div>
            
           ):
           (
            <p onClick=
            {() => setShowForm(true)}
            > + Add Task</p>
           )}
             
       

         </div>

    )
}

export default Column;