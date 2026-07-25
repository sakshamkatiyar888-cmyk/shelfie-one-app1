import { createContext,useContext,useEffect,useState } from "react";
const BookContext=createContext();

export const BookProvider=({children})=>{
    const [books,setBooks]=
    useState(()=>{
        const savedBooks=
        localStorage.getItem("books");
        return savedBooks ?
        JSON.parse(savedBooks) : [];
    });
    const [search,setSearch]=useState("");

    useEffect(()=>{
        localStorage.setItem("books",JSON.stringify(books));
    },[books]);


    const addBook=(book)=>{
        setBooks((prev)=>[...prev,
            book
        ]);     
    };

    const deleteBook=(id)=>{
        setBooks((prev)=>
        prev.filter((book)=>book.id !==id));
    };

    const updateBook=(updatedBook)=>{
        setBooks((prev)=>
        prev.map((book)=>
        book.id===updatedBook.id ? updatedBook:book));
    };

    const filteredBooks = books.filter((book) => {
    const keyword = search.toLowerCase();

    return (
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword)
      );
    });
    return(
        <BookContext.Provider
        value={{
            books,
            filteredBooks,
            search,
            setSearch,
            addBook,
            deleteBook,
            updateBook
        }}
        >{children}</BookContext.Provider>
    );
};
export const useBooks=()=>
useContext(BookContext);