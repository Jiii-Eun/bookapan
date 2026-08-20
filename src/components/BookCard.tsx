import { Link } from "react-router-dom";
import type { Book } from "../types/Book";

export default function BookCard({
  listTitle,
  listId,
  bookItems,
}: {
  listTitle: string;
  listId: string;
  bookItems: Book[];
}) {
  return (
    <div className="book-list-container" id={listId}>
      <div className="book-list-title">
        <h2>
          {listTitle}
          {listTitle === "신간도서" ? (
            <span className="new-book-badge">New!</span>
          ) : (
            ""
          )}
        </h2>
      </div>

      <div className="book-list">
        {bookItems?.map((book: Book) => (
          <div key={book.itemId} className="book-card">
            <Link to={`/book/${book.itemId}`} className="cover-link">
              <img src={book.cover} alt={book.title} className="book-cover" />
            </Link>
            <Link to={`/book/${book.itemId}`}>
              <h3 className="book-title" title={book.title}>
                {book.title}
              </h3>
            </Link>
            <p className="book-author">{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
