import { useState } from "react";
import Button from "./common/Button";

export default function Search() {
  const searchType = [
    { value: "all", label: "통합검색" },
    { value: "title", label: "국내도서" },
    { value: "author", label: "해외도서" },
    { value: "publisher", label: "e-book" },
    { value: "music", label: "음반" },
  ];
  const [selectedSearchType, setSelectedSearchType] = useState(searchType[0]);
  const [selectBoxOpen, setSelectBoxOpen] = useState(false);

  return (
    <div className="search-container">
      <div className="select-box">
        <Button
          className="select-label"
          onClick={() => setSelectBoxOpen((prev) => !prev)}
        >
          {selectedSearchType.label}
        </Button>
        {selectBoxOpen && (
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
        )}
      </div>
      <div className="search-box">
        <input type="text" placeholder="책, 작가를 검색하세요" />
        <Button className="search-icon">
          <span className="material-symbols-outlined">search</span>
        </Button>
      </div>
    </div>
  );
}
