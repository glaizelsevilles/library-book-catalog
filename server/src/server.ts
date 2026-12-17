import express, { Request, Response } from "express"; 
import cors from "cors";

interface Book { 
  id: number;           
  title: string;       
  author: string;      
  genre: string;        
  availability: string; 
}

const app = express(); 
const PORT = 3000;     

app.use(cors());         
app.use(express.json()); 

let books: Book[] = [ 
  { id: 1, title: "Movie 1", author: "Author1", genre: "romcom", availability: "Available" },
  { id: 2, title: "Movie 2", author: "Author2", genre: "commedy", availability: "Borrowed" },
  { id: 3, title: "Movie 3", author: "Author3", genre: " Fiction", availability: "Available" },
  { id: 4, title: "Movie 4", author: "Author4", genre: "thriller", availability: "Available" },
  { id: 5, title: "Movie 5", author: "Author5", genre: "Fiction", availability: "Reserved" },
  { id: 6, title: "Movie 6", author: "Author6", genre: "comedy", availability: "Borrowed" },
  { id: 7, title: "Movie 7", author: "Author7", genre: "romcom", availability: "Available" },
  { id: 8, title: "Movie 8", author: "Author8", genre: "horror", availability: "Available" },
];


app.get("/api/books", (_req: Request, res: Response) => { 
  res.status(200).json(books); 
});



app.get("/api/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id); 

  if (!id) { 
    res.status(400).json({ message: "Invalid book ID." });
    return;
  }

  const readID = books.find((item) => item.id === id);
  if (!readID) {
    res.status(404).json({ message: "Book with ID " + id + " not found." });
    return;
  }

  res.status(200).json(readID); 
});

app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`);
});