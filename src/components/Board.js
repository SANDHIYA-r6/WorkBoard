import React, { useState, useEffect } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column.js';
import './Board.css';
import './Column.css';



const Board = () => {
    const [tasks, setTasks] = useState([]);
    const [columns, setColumns] = useState(["To Do", "In Progress", "Done"]);
    const [showListForm, setShowListForm] = useState(false);
    const [newListName, setNewListName] = useState("");

    useEffect(() => {
    fetch("http://localhost:5000/tasks")
        .then(response => response.json())
        .then(data => setTasks(data))
        .catch(error => console.log(error));

    fetch("http://localhost:5000/columns")
        .then(response => response.json())
        .then(data => setColumns(data.map(column => column.name)))
        .catch(error => console.log(error));
}, []);

    const addTask = async (newTask) => {
        try {
            const response = await fetch("http://localhost:5000/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newTask)
            });

            const savedTask = await response.json();

            if (response.ok) {
                setTasks([...tasks, savedTask]);
            } else {
                console.log(savedTask);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const deleteTask = async (id) => {
    try {
        const response = await fetch(`http://localhost:5000/tasks/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            setTasks(tasks.filter(task => task._id !== id));
        }
    } catch (error) {
        console.log(error);
    }
};
const handleDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId) return;

    try {
        const response = await fetch(`http://localhost:5000/tasks/${draggableId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: destination.droppableId
            })
        });

        if (response.ok) {
            const updatedTask = await response.json();

            setTasks(currentTasks =>
                currentTasks.map(task =>
                    task._id === draggableId ? updatedTask : task
                )
            );
        }
    } catch (error) {
        console.log(error);
    }
};
const addColumn = async () => {
    const name = newListName.trim();

    if (!name) return;

    if (columns.some(column => column.toLowerCase() === name.toLowerCase())) {
        alert("This list already exists!");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/columns", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name })
        });

        const savedColumn = await response.json();

        if (response.ok) {
            setColumns(currentColumns => [...currentColumns, savedColumn.name]);
            setNewListName("");
            setShowListForm(false);
        } else {
            alert(savedColumn.message || "Could not add list");
        }
    } catch (error) {
        console.log(error);
    }
};
   return (
    <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board">
            {columns.map((column) => (
                <Column
                    key={column}
                    title={column}
                    tasks={tasks.filter(task => task.status === column)}
                    onAddTask={addTask}
                    onDeleteTask={deleteTask}
                />
            ))}

            <div className="add-list-container">
                {showListForm ? (
                    <div className="add-list-form">
                        <input
                            type="text"
                            placeholder="Enter list name..."
                            value={newListName}
                            onChange={(e) => setNewListName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") addColumn();
                            }}
                        />

                        <button onClick={addColumn}>Add list</button>
                        <button onClick={() => {
                            setShowListForm(false);
                            setNewListName("");
                        }}>
                            ✕
                        </button>
                    </div>
                ) : (
                    <button
                        className="add-list-button"
                        onClick={() => setShowListForm(true)}
                    >
                        + Add another list
                    </button>
                )}
            </div>
        </div>
    </DragDropContext>
);
};

export default Board;