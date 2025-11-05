import './App.css'
import Board from './components/Board';
import Title from './components/Title';
import Message from './components/Message/Message';

const App = () => (
    <>
     <Title/>
     <Message text="Player 1 (X)" />;
     <Board 
     board={[
        ['', '', ''],
        ['', '', ''],
        ['', '', '']]}
        onClick={console.log}/>
     </>
);

export default App
