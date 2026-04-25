import { useParams } from 'react-router-dom';
import './DisplayBooks.css';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../api/client.js';

export default function DisplayBooks(){
    const params = useParams();
    let genre = params.genre;
    let books = [];
    const [all_books, setAllBooks] = useState([]);
    if(genre){
        genre = genre ? genre.replace(/-/g," ") : genre;
        genre = genre.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

    }
    useEffect(() => {
        async function fetchBooks(){
            try{
                const data = await apiFetch("/api/books");
                setAllBooks(data);
            }catch(e){
                console.error("Couldn't find the books", e);
            }
        }
        fetchBooks();
    }, []);
    console.log(books);

    if(!genre){
        genre="Popular";
        books = all_books;
    }else{
        books = all_books.filter((book)=>book.genre.some(gen=>gen.toLowerCase().includes(genre.toLowerCase())));
    }
    // console.log(books);
    return <div className='displaybooks'>
        <h3>{`${genre} Books`}</h3>
        <div className='books-list'>
            {books.length > 0 && books.map((book)=>{
                return <div key={book.id} className='book-item'> 
                    <div className="book-column">
                        <img src={book.image} alt="" />
                        <div className="book-part">
                            <div className="book-titles">
                                <div className="book-name">
                                    <h3>{book.title}</h3>
                                </div>
                                <h4>by {book.author.name}</h4>
                                <p>avg.rating 4.30 - 1,434,675 ratings</p>
                            </div>
                            <button>Want to Read</button>
                        </div>   
                    </div>
                    <hr/>
                    </div>
            })}
        </div>
    </div>
}