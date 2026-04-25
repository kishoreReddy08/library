import './Hero.css';
import book_shelf from '../../assets/current_book.svg';
import want_to_read from '../../assets/want-to-read.svg';
import news from '../../assets/News.jpg';
import amma_diary from '../../assets/Amma Diary lo.jpg';
import books from '../../assets/top-rated';
import BookList from '../BookList/BookList';

export default function Hero(){
    const sci_fi = books.filter((book)=> book.genre.includes("Science Fiction"));
    // console.log(sci_fi);
    const fiction = books.filter(book => book.genre.includes("Fiction"));
    const epic = books.filter(book => book.genre.includes("Epic"));
    const classics = books.filter(book => book.genre.includes("Classics"));
    return <div className="hero">
        <div className="hero-left">
            <div className="currently-reading">
                <h3>CURRENTLY READING</h3>
                <div className="current-book">
                    <img src={book_shelf} alt="" />
                    <p>What are you reading?</p>
                </div>
            <hr/>
            </div>
            <div className="want-to-read">
                <img src={want_to_read} alt="" />
                <p>What do you want to read next?</p>
            </div>
                <hr/>
                <div className='book-shelf'>
                    <h3>BOOK SHELF</h3>
                    <div className='shelf-items'>
                        <p>Want to read</p>
                        <p>Currently Reading</p>
                        <p>Read</p>
                    </div>
                </div>
        </div>
        <div className="hero-middle">
            <div className="ordered-books">
                <BookList list={books} title="Popular"/>
                <BookList list={sci_fi} title="Science Fiction"/>
                <BookList list={fiction} title="Fiction"/>
                {/* <BookList list={epic} title="Epic"/> */}
                <BookList list={classics} title="Classics"/>
            </div>
        </div>
        <div className="hero-right">
            <div className="news">
                <h3>NEWS & INTERVIEWS</h3>
                <img src={news} alt="" />
                <p>35 likes</p>
            </div>
            <hr/>
            <div className="recommendations">
                <h3>RECOMMENDATIONS</h3>
                <div className='book-space'>
                    <img src={amma_diary} alt="" />
                    <div className='book-details'>    
                        <h3>Amma Diarylo Konni Pageelu</h3>
                        <p>by Ravi Mantri</p>
                        <button>Want to Read</button>
                    </div>
                </div>
                <div className='book-description'>
                <p>నాకో సంగతి చెప్పు... అసలు ఎవరైనా నీకు ఇంతకు ముందు ఉత్తరం రాశారా? ప్రేమలేఖలో, మామూలు లేఖలో. పోనీ నువ్వెప్పుడైనా రాశావా? మామూలుగా మనం రోజూ మాట్లాడుకునే మాటల్నే పొందిగ్గా పేర్చి కాయితం మీద పెడితే ఉత్తరం అయిపోతుందనుకునే అల్పసంతోషిని నేను. ఇవాళెందుకో ఇప్పటికిప్పుడే నీకో ప్రేమకథ చెప్పాలనిపించి, నీకు ఉత్తరాలు చదివే అలవాటుందో లేదో తెలీకుండానే రాసేస్తున్నాను.
బహుశా నేను అమ్మకథని చెప్పాలనుకోవడం దగ్గర, అమ్మకి కూడా ప్రేమకథ ఉంటుందనుకోవడం దగ్గర ఈ ప్రయాణం మొదలై ఉండొచ్చు. వెన్నెల రాత్రుల్లో అలల్ని లెక్కపెడుతూ, కలల్ని దాచుకుంటూ నేను ఇష్టంగా రాసిన ప్రేమలేఖే నా ఈ అమ్మడైరీలో కొన్నిపేజీలు.
ఇది అమ్మ ప్రేమకథ.</p>
                </div>
                <span>Continue reading</span>
            </div>
        </div>
    </div>
}