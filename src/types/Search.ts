export interface SearchItem {
  itemId: string;
  title: string;
  cover: string;
  author: string;
  publisher: string;
  pubDate: string;
  priceSales: number;
  priceStandard: number;
  categoryName?: string;
  mallType?: string;
  salesPoint?: number;
  mileage?: number;
}
