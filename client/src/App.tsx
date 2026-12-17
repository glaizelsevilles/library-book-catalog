
import { useEffect, useState } from 'react';

import './App.css';


interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  availability: string;
}


export default function App() {
 
  const [books, setBooks] = useState<Book[]>([]);
  
  const [status, setStatus] = useState('loading');

  useEffect(() => {
   
    fetch('http://localhost:3000/api/books')
      
      .then((res) => {
        
        if (!res.ok) {
          throw new Error();
        }
        return res.json();
      })
     
      .then((data) => {
        setBooks(data);
        setStatus('done');
      })
      
      .catch(() => {
        setStatus('error');
      });
  }, []); 


  if (status === 'loading') {
    return <p>Loading books...</p>;
  }


  if (status === 'error') {
    return <p className="error">Could not load books from the API.</p>;
  }

 
  return (
    <div className="app">
      <h1>Library Book Catalog</h1>
      <h1>By: Glaizel Anne Sevilles</h1>
     
      {books.map((item) => (
      
        <div className="card" key={item.id}>
          <p>ID: {item.id}</p>
          <p>Title: {item.title}</p>
          <p>Author: {item.author}</p>
          <p>Genre: {item.genre}</p>
          <p>Availability: {item.availability}</p>
        </div>
      ))}
    </div>
  );
}