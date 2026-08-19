import { useAPI } from "../api/useApi";
import Loading from "./common/Loading";
import { getBookList } from "../api/bookApi";
import type { Book } from "../types/Book";
import { Link } from "react-router-dom";

export default function BookList({
  category,
  searchTarget,
}: {
  category?: string;
  searchTarget?: string;
}) {
  const { data, loading, error } = useAPI(() =>
    getBookList("Bestseller", 25, "Big", searchTarget, "", 2026, 8, 1),
  );

  if (loading) return <Loading />;
  if (error) return <div>Error: {error.message}</div>;

  const bookItems = data?.item;

  const formatPubDate = (date: string) => {
    const [year, month, day] = date.split("-");
    if (!year || !month || !day) return date;
    return `${year}.${month}.${day}`;
  };

  return (
    <>
      <div className="max-width">
        <h2 className="book-category-title">{category}</h2>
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
              <div className="book-info">
                <p className="book-pubDate">{formatPubDate(book.pubDate)}</p>
                <div className="book-price-container">
                  <p className="book-price">
                    {book.priceSales.toLocaleString()}원
                  </p>
                  <p className="book-price-discount">
                    {book.priceStandard.toLocaleString()}원
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
