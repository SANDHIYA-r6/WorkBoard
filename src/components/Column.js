import react from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import{ useState } from 'react';
import TaskCard from './TaskCard.js';
import './TaskCard.css';


const Column = (props) =>
{
    const[isEditing, setIsEditing] = useState(false);
    const[updatedTitle, setUpdatedTitle] = useState(props.title); 
    const [showForm, setShowForm] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    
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

            

        <Droppable droppableId={props.title}>
    {(provided) => (
        <div
            className="task-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
        >
            {props.tasks.map((task, index) => (
                <Draggable
                    key={task._id}
                    draggableId={task._id}
                    index={index}
                >
                    {(provided) => (
                        <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                        >
                            <TaskCard
                                title={task.title}
                                description={task.description}
                                priority={task.priority}
                                onClick={() => setSelectedTask(task)}
                                id={task._id}
                                onDelete={props.onDeleteTask}
                            />
                        </div>
                    )}
                </Draggable>
            ))}
            {provided.placeholder}
        </div>
    )}
</Droppable>

        {selectedtask && (

            <div className="task-details">

                <button className="close-button"
                 onClick={() => setSelectedTask(null)}>
                    ✕
                </button>

                <div className='detail-section'> 
                    <h3>Title</h3>
                    <p>{selectedtask.title}</p>
                </div>

                <div className='detail-section'>
                    <h3>Description</h3>
                    <div className='description-container'>
                        <p>{selectedtask.description}</p>
                    </div>
                </div>
                <div className='detail-section'>
                    <h3>Priority</h3>
                    <span className={`priority-tag ${selectedtask.priority.toLowerCase()}`}> {selectedtask.priority}
                    </span>
                </div>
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
                                    priority: newTaskPriority,
                                    status: props.title
                                };

                                props.onAddTask(newTask);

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