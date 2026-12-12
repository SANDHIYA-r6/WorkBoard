import react from 'react';

const TaskCard = (props) =>
{
    return(
        <div className="task-card" onClick={props.onClick}>
            <h3>{props.title}</h3>
            <span className={`priority-tag ${props.priority.toLowerCase()}`}>
                {props.priority}
            </span>
            
        </div>
    )
}

export default TaskCard;