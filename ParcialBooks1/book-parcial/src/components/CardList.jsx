import CardBook from "./CardBook";

const CardList = ({books}) => {
    return (
        <div>
            {books.map((book) => 
            <CardBook book={book} key={book.id}/>)}
        </div>
    )
}

export default CardList;