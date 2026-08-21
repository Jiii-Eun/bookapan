import { NavLink } from "react-router-dom";
import { getBookList } from "../api/bookApi";
import { useAPI } from "../api/useApi";
import Loading from "../components/common/Loading";
import BookCard from "../components/BookCard";

export default function Home() {
  const { data, loading, error } = useAPI(() =>
    getBookList("ItemNewSpecial", 5),
  );

  const { data: bestSellersData } = useAPI(() =>
    getBookList("Bestseller", 5, "Big", "Book", "", 2026, 8, 1),
  );

  const { data: newSpecialData } = useAPI(() =>
    getBookList("ItemNewSpecial", 5),
  );
  const { data: editorChoiceData } = useAPI(() =>
    getBookList("ItemEditorChoice", 5, "Big", "Book", "53474"),
  );

  const bookItems = data?.item;
  const bestSellersItems = bestSellersData?.item;
  const newSpecialItems = newSpecialData?.item;
  const editorChoiceItems = editorChoiceData?.item;

  const onScroll = (e: React.UIEvent<HTMLElement>) => {
    e.preventDefault();
    const id = e.currentTarget.getAttribute("href")?.slice(1);
    document.getElementById(id ?? "")?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { label: "신간도서⭐", mobileLabel: "신간⭐", to: "#new-books" },
    {
      label: "베스트셀러🏆",
      mobileLabel: "베스트🏆",
      to: "#best-sellers",
      className: "best-seller",
    },
    {
      label: "주목할 만한 신간🔥",
      mobileLabel: "주목🔥",
      to: "#new-special",
    },
    {
      label: "편집자 추천💡",
      mobileLabel: "편집자💡",
      to: "#editor-choice",
    },
  ];

  return (
    <>
      {loading ? (
        <Loading />
      ) : error ? (
        <div>Error: {error.message}</div>
      ) : (
        <>
          <div className="max-width">
            <nav className="book-nav-container">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onScroll}
                  className={({ isActive }) =>
                    `${isActive ? "active" : ""} ${item.className ? ` ${item.className}` : ""}`
                  }
                >
                  <div className="desktop-label">{item.label}</div>
                  <div className="mobile-label">{item.mobileLabel}</div>
                </NavLink>
              ))}
            </nav>
            <BookCard
              listTitle="신간도서"
              listId="#new-books"
              bookItems={bookItems || []}
            />
            <BookCard
              listTitle="이 달의 베스트셀러"
              listId="#best-sellers"
              bookItems={bestSellersItems || []}
            />
            <BookCard
              listTitle="주목할 만한 신간"
              listId="#new-special"
              bookItems={newSpecialItems || []}
            />
            <BookCard
              listTitle="편집자 추천"
              listId="#editor-choice"
              bookItems={editorChoiceItems || []}
            />
          </div>
        </>
      )}
    </>
  );
}
