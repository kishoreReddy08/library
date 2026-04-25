import { useEffect, useRef } from 'react';
import Book from '../Book/Book';
import './BookList.css';
import chevron_right from '../../../src/assets/chevron_right.png';
import { useNavigate } from 'react-router-dom';

export default function BookList({list,title}){
    const navigate = useNavigate();
    let genre = {title};
    let url = "/books";
    if(genre.title !== "Popular"){
        url += `/${ genre.title.toLowerCase().replace(/\s+/g, "-") }`;
    }
    const booksRef = useRef();
    function handleWheel(e){
        e.preventDefault();
        booksRef.current.scrollLeft +=e.deltaY;
    }
    useEffect(()=>{
        booksRef.current.addEventListener("wheel",handleWheel);
    })

    return <div className="booklist">
        <div className="display-genre">
            <h3>{title}</h3>
            <img src={chevron_right} alt="" onClick={()=>navigate(url) }/>
        </div>
        <div className="books" ref={booksRef}>
            {list.map((item,i) =>{
            return <Book key={i} image={item.image} title={item.title} id={item.id}/>})}
        </div>
    </div>
}