import './Cell.css';

type CellProps = {
    value: string;
    onClick: () => void;
}

const Cell: React.FC<CellProps> = ({value, onClick}) => 
<button onClick={onClick}>
    <img src="" alt="Imagen vacia de momento" />
</button>;

export default Cell;