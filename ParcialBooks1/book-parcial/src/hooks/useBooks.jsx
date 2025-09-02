import { useState, useEffect } from "react";

const useBooks = (search) => {
    const [books, setBooks] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getBooks = async () => {
            try {
                const datos = await fetch (`https://openlibrary.org/search.json?q=${search}&limit=10.`)
                .then((res) => res.json())
                .then((datos) => setBooks(datos.docs));
                console.log(datos);
                
                
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false)
            }
        }

    getBooks();
    }, [search])

    return {books, error, loading}
}

export default useBooks;