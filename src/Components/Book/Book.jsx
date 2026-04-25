import './Book.css';

export default function Book(props){
    return <div className="book">
        <img src={props.image} alt="" />
        <p>{props.title}</p>
    </div>
}