import './Message.css';

type MessageProps = {
    text: string;
}

const Message: React.FC<MessageProps> = ({ text }) => <h2>{text}</h2>;

export default Message;