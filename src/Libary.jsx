import Book from "./Books"

export default function Libary ({books}){
    return(
        <div>
            <h2>This is national Libary of Bangladesh</h2>
            <p>Books Collection: {books.length}</p>
            <p>Address: </p>

            <ul>
                {
                    books.map((book) => <Book key={book.id} book={book}></Book>)
                }
            </ul>
        </div>

    )
}