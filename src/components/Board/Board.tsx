import '.board.css';
import Cell from '../Cell/Cell';

type BoardProps = {
    board: string[][];
    onClick: () => void;
}

const Board = ({board, onClick}) => 
<div id='board'>
    <div class="row">
    <Cell value="" onClick={onClick}/>
    <Cell value="" onClick={onClick}/>
    <Cell value="" onClick={onClick}/>
    </div>
    <div class="row">
    <Cell value="" onClick={onClick} />
    <Cell value="" onClick={onClick}/>
    <Cell value="" onClick={onClick}/>
    </div>
    <div class="row"></div>
    <Cell value="" onClick={onClick}/>
    <Cell value="" onClick={onClick}/>
    <Cell value="" onClick={onClick}/>
</div>

export default Board;