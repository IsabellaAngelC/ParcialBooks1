

const CardBook = ({book}) => {
    return(
        <div>
            <h2>{book.title}</h2>
            <h3>{book.author_name}</h3>
            <p>{book.first_publish_year}</p>

            <button>Agregar a lista</button>
        </div>
    )
}

export default CardBook;