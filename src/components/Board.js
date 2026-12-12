import react from 'react';
import Column from './Column.js';
import './Board.css';
import './Column.css';

const Board = () =>
{
    return(

        <div className="board">
            <Column title="To Do"/>
            <Column title="In Progress"/>
            <Column title="Done"/>
        </div>

    )
}

export default Board;