import { useState } from "react";
import { getBooks } from "../api/bookApi";
import { useAPI } from "../api/useApi";
import { Link, useSearchParams } from "react-router-dom";
import Button from "../components/common/Button";
import type { SearchItem } from "../types/Search";

const MALL_LABEL: Record<string, string> = {
  BOOK: "국내도서",
  Book: "국내도서",
  FOREIGN: "해외도서",
  Foreign: "해외도서",
  EBOOK: "e-book",
  eBook: "e-book",
  MUSIC: "음반",
  Music: "음반",
  DVD: "DVD",
};

function mallLabel(item: SearchItem, searchTarget: string) {
  if (item.categoryName) return item.categoryName.split(">")[0];
  return MALL_LABEL[item.mallType ?? ""] ?? MALL_LABEL[searchTarget] ?? "도서";
}

function splitTitle(title: string) {
  const idx = title.indexOf(" - ");
  if (idx === -1) return { main: title, sub: "" };
  return { main: title.slice(0, idx), sub: title.slice(idx + 3) };
}

function formatPubDate(pubDate: string) {
  const [year, month] = pubDate.split("-");
  if (!year) return pubDate;
  if (!month) return `${year}년`;
  return `${year}년 ${Number(month)}월`;
}

export default function Search() {
  const [query] = useSearchParams();
  const getQuery = query.get("q") ?? "";
  const selectedSearchType = query.get("searchTarget") ?? "";

  const maxResultsType = [
    { value: 10, label: "10개" },
    { value: 25, label: "25개" },
    { value: 50, label: "50개" },
  ];

  const [maxResults, setMaxResults] = useState(maxResultsType[0]);
  const [start, setStart] = useState(1);
  const [selectBoxOpen, setSelectBoxOpen] = useState(false);

  const { data } = useAPI(
    () => getBooks(getQuery, selectedSearchType, maxResults.value, start),
    [getQuery, selectedSearchType, maxResults.value, start],
  );

  const resultItem = data?.item;

  console.log(data);

  const PAGE_GROUP = 5;
  const ALADIN_MAX = 200;
  const totalPages = Math.min(
    Math.ceil((data?.totalResults ?? 0) / maxResults.value),
    Math.floor(ALADIN_MAX / maxResults.value),
  );

  const groupStart = Math.floor((start - 1) / PAGE_GROUP) * PAGE_GROUP + 1;
  const groupEnd = Math.min(groupStart + PAGE_GROUP - 1, totalPages);

  const pages = Array.from(
    { length: groupEnd - groupStart + 1 },
    (_, i) => groupStart + i,
  );
  const goPrevGroup = () => setStart(Math.max(1, groupStart - PAGE_GROUP));
  const goNextGroup = () => {
    if (groupEnd >= totalPages) {
      setStart(totalPages);
      return;
    }
    setStart(groupEnd + 1);
  };

  return (
    <>
      <div className="max-width search-result-container">
        <div className="search-result-header-container">
          <div className="search-result-header">
            <div className="search-result-header-title">
              <span className="search-result-header-title-query">
                '{getQuery}'
              </span>
              <span className="search-result-header-title-result">
                {" "}
                검색 결과
              </span>
            </div>
            <div className="search-result-header-count">
              <span className="search-result-header-count-number">
                {" "}
                {data?.totalResults.toLocaleString("ko-KR")}
              </span>
              <span className="search-result-header-count-unit">건</span>
            </div>
          </div>
          <div className="select-box">
            <Button
              className="select-label search-result-header-select-box"
              onClick={() => setSelectBoxOpen((prev) => !prev)}
            >
              {maxResults.label}
            </Button>
            <div
              className={`select-list-panel search-result-header-select-list ${selectBoxOpen ? "is-open" : ""}`}
            >
              <ul className="select-list">
                {maxResultsType.map((type) => (
                  <li
                    key={type.value}
                    className={`select-item search-result-header-select-item ${maxResults.value === type.value ? "active" : ""}`}
                    onClick={() => {
                      setMaxResults(type);
                      setStart(data?.startIndex ?? 1);
                      setSelectBoxOpen(false);
                    }}
                  >
                    {type.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* 검색 결과 리스트 */}
        <div className="search-result-list">
          {resultItem?.map((item: SearchItem) => {
            const discount =
              item.priceStandard > 0
                ? Math.round(
                    ((item.priceStandard - item.priceSales) /
                      item.priceStandard) *
                      100,
                  )
                : 0;
            const { main, sub } = splitTitle(item.title);
            const category = mallLabel(item, selectedSearchType);

            return (
              <article key={item.itemId} className="search-result-item">
                <div className="search-result-cover">
                  <Link
                    to={`/book/${item.itemId}`}
                    className="search-result-cover-link"
                  >
                    <img src={item.cover} alt={item.title} />
                  </Link>
                </div>
                <div className="search-result-info">
                  <p className="search-result-title-row">
                    <span className="search-result-mall">[{category}]</span>
                    <Link
                      to={`/book/${item.itemId}`}
                      className="search-result-title"
                    >
                      {main}
                    </Link>
                    {sub && (
                      <>
                        <span className="search-result-title-bar">|</span>
                        <span className="search-result-title-sub">{sub}</span>
                      </>
                    )}
                  </p>
                  <p className="search-result-meta">
                    <span>{item.author}</span>
                    <span>|</span>
                    <span>{item.publisher}</span>
                    <span>|</span>
                    <span>{formatPubDate(item.pubDate)}</span>
                  </p>
                  <p className="search-result-price">
                    {discount > 0 && (
                      <>
                        <span className="search-result-price-standard">
                          {item.priceStandard.toLocaleString("ko-KR")}원
                        </span>
                        <span className="search-result-price-arrow">→</span>
                      </>
                    )}
                    <span className="search-result-price-sales">
                      {item.priceSales.toLocaleString("ko-KR")}원
                    </span>
                    {discount > 0 && (
                      <span className="search-result-discount">
                        ({discount}%할인)
                      </span>
                    )}
                    {item.mileage != null && item.mileage > 0 && (
                      <span className="search-result-mileage">
                        마일리지 {item.mileage.toLocaleString("ko-KR")}원
                      </span>
                    )}
                  </p>
                  {item.salesPoint != null && item.salesPoint > 0 && (
                    <p className="search-result-sales-point">
                      세일즈포인트 : {item.salesPoint.toLocaleString("ko-KR")}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* 페이지 네비게이션 */}
        <div className="search-result-pagination">
          <Button
            className="search-result-pagination-button"
            onClick={goPrevGroup}
            disabled={start === 1}
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </Button>
          {pages.map((page) => (
            <Button
              key={page}
              className={`search-result-pagination-button ${start === page ? "active" : ""}`}
              onClick={() => setStart(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            className="search-result-pagination-button"
            onClick={goNextGroup}
            disabled={start >= totalPages}
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </Button>
        </div>
      </div>
    </>
  );
}
