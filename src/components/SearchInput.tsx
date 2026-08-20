import { useState } from "react";
import Button from "./common/Button";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const searchType = [
    { value: "All", label: "통합검색" },
    { value: "Book", label: "국내도서" },
    { value: "Foreign", label: "해외도서" },
    { value: "eBook", label: "e-book" },
    { value: "Music", label: "음반" },
  ];

  const navigate = useNavigate();

  const [selectedSearchType, setSelectedSearchType] = useState(searchType[0]);
  const [selectBoxOpen, setSelectBoxOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const onSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    navigate(
      `/search/?q=${encodeURIComponent(q)}&searchTarget=${selectedSearchType.value}`,
    );
  };

  return (
    <div className="search-container">
      <div className="select-box">
        <Button
          className="select-label"
          onClick={() => setSelectBoxOpen((prev) => !prev)}
        >
          {selectedSearchType.label}
        </Button>
        <div className={`select-list-panel ${selectBoxOpen ? "is-open" : ""}`}>
          <ul className="select-list">
            {searchType.map((type) => (
              <li
                key={type.value}
                className={`select-item ${selectedSearchType.value === type.value ? "active" : ""}`}
                onClick={() => {
                  setSelectedSearchType(type);
                  setSelectBoxOpen(false);
                }}
              >
                {type.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="search-box">
        <input
          type="text"
          placeholder="책, 작가를 검색하세요"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch();
          }}
        />
        <Button className="search-icon" onClick={onSearch}>
          <span className="material-symbols-outlined">search</span>
        </Button>
      </div>
    </div>
  );
}
