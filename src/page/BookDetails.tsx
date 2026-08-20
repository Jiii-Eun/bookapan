import { useParams } from "react-router-dom";
import { getBook } from "../api/bookApi";
import { useAPI } from "../api/useApi";
import Loading from "../components/common/Loading";
import Button from "../components/common/Button";
import { useState } from "react";

export default function BookDetails() {
  const { id } = useParams();
  const { data, loading, error } = useAPI(() => getBook(id ?? "", "Big"));

  const [quantity, setQuantity] = useState<number>(1);

  if (loading) return <Loading />;
  if (error) return <div>Error: {error.message}</div>;

  const bookDetails = data?.item?.[0];

  const {
    priceStandard,
    priceSales,
    title,
    seriesInfo,
    author,
    publisher,
    pubDate,
    subInfo,
    description,
    cover,
  } = bookDetails ?? {};

  const discountAmount = priceStandard - priceSales;
  const discountRatePercentage = (discountAmount / priceStandard) * 100;

  const increase = () => {
    if (quantity < 10) {
      setQuantity(quantity + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  console.log(data);

  return (
    <div className="max-width book-details-container-outer">
      <div className="book-details-container-inner">
        <span className="book-details-best-seller-rank">
          {subInfo?.bestSellerRank}
        </span>
        <div className="book-details-title-container">
          <h2 className="book-details-title">{title}</h2>
          {seriesInfo && (
            <>
              <span>|</span>
              <div>{seriesInfo?.seriesName}</div>
            </>
          )}
        </div>
        <div className="book-details-info-sub">
          <p>{author}</p>
          <span>|</span>
          <p>{publisher}</p>
          <span>|</span>
          <p>{pubDate}</p>
          {subInfo?.originalTitle && (
            <>
              <span>|</span>
              <p>원제: {subInfo?.originalTitle}</p>
            </>
          )}
        </div>
      </div>
      <div className="book-details-container">
        <img src={cover} alt={title} className="book-details-cover" />
        <div className="book-details-info">
          <div className="book-details-info-price">
            <p className="book-details-info-item">
              <span className="book-details-info-label">정가</span>
              <span className="book-details-info-standard-price">
                {priceStandard.toLocaleString("ko-KR")}원
              </span>
            </p>
            <p className="book-details-info-item">
              <span className="book-details-info-label">판매가</span>
              <span className="book-details-info-value">
                {priceSales.toLocaleString("ko-KR")}
              </span>
              원
              {discountAmount > 0 && (
                <span className="book-details-info-discount">
                  ({discountRatePercentage}%,{" "}
                  {discountAmount.toLocaleString("ko-KR")}원 할인)
                </span>
              )}
            </p>
          </div>
          {description && (
            <p className="book-details-info-item">
              <span className="book-details-info-label">요약</span>
              <p className="book-details-info-description">{description}</p>
            </p>
          )}

          <div className="book-details-info-price-control">
            <div>
              <div className="book-details-info-price-control-quantity">
                <span className="book-details-info-label">수량</span>
                <div className="quantity-control">
                  <Button
                    onClick={decrease}
                    disabled={quantity <= 1}
                    className={quantity <= 1 ? "disabled" : ""}
                  >
                    <div>-</div>
                  </Button>
                  <span>{quantity}</span>
                  <Button
                    type="button"
                    onClick={increase}
                    disabled={quantity >= 10}
                    className={quantity >= 10 ? "disabled" : ""}
                  >
                    <div>+</div>
                  </Button>
                </div>
              </div>
              <div className="book-details-info-price-control-total">
                <span className="book-details-info-label">총 가격</span>
                <span className="book-details-info-value">
                  {(priceSales * quantity).toLocaleString("ko-KR")}
                </span>
                원
              </div>
            </div>

            <div className="book-details-info-price-control-buttons">
              <Button className="book-details-cart-button">
                장바구니 담기
              </Button>
              <Button className="book-details-buy-button">바로구매</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
