import React from 'react';

const TaskCard = (props) => {
    return (
        
        <div className="task-card" onClick={props.onClick}>
            <h3>{props.title}</h3>

            <span className={`priority-tag ${props.priority.toLowerCase()}`}>
                {props.priority}
            </span>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    props.onDelete(props.id);
                }}
            >
                Delete
            </button>
        </div>
    );
};

export default TaskCard;