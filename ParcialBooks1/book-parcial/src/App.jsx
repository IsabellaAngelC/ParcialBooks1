import './App.css'
import { useState } from 'react'
import CardList from './components/CardList'
import useBooks from './hooks/useBooks'


//opción 1 donde pinta la info pero no hago busqueda
function App() {
  const [search, setSearch] = useState('')
  const {books, error, loading} = useBooks();

  const filteredBooks = books.filter((book) => book.title.toLowerCase().includes(search.toLowerCase()));
   if(error) return <p>Hay un error: {error}</p>
    if(loading) return <p>Cargando.....</p>

    const HandleSearch = () => {
       alert('You clicked me!');
    }

  return (
    <>
      <input
      type='text'
      placeholder='Search book'
      value={search}
      onChange={(e) =>setSearch(e.target.value)}
      />

      <button onClick={HandleSearch}>Buscar</button>

    <CardList books={filteredBooks}></CardList>

    </>
  )
}

export default App

//opción 2 donde está casi listo pero no pinta los filtrados, solo trae toda la info a la consola

// function App() {
//   const [search, setSearch] = useState('')
//   const {books, error, loading} = useBooks(search);

//   const HandleSearch = () => {
//   console.log(books);
    
//   const filteredBooks = books.filter((book) => book.title.toLowerCase().includes(search.toLowerCase()));
//   return <CardList books={filteredBooks}></CardList>
  
//   if(error) return <p>Hay un error: {error}</p>
//     if(loading) return <p>Cargando.....</p>
   
//     }

//   return (
//     <>
//       <input
//       type='text'
//       placeholder='Search book'
//       value={search}
//       onChange={(e) =>setSearch(e.target.value)}
//       />

//       <button onClick={HandleSearch}>Buscar</button>

//       <h2>Tus libros guardados</h2>
    

//     </>
//   )
// }

// export default App
