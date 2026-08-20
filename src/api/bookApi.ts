const API_URL = "/aladin";
const API_key = import.meta.env.VITE_ALADIN_API_KEY;

//상품 검색 API
// searchQuery: 검색어, searchTarget: 검색 대상 (Book:국내도서, Foreign : 외국도서, eBook: 전자책, Music : 음반, All)
export const getBooks = async (
  searchQuery: string,
  searchTarget: string = "Book",
  maxResults: number,
  start: number,
) => {
  const response = await fetch(
    `${API_URL}/ItemSearch.aspx?ttbkey=${API_key}&Query=${searchQuery}&MaxResults=${maxResults}&start=${start}&SearchTarget=${searchTarget}&output=JS&Version=20131101`,
    {
      method: "GET",
    },
  );
  return response.json();
};

// 상품 리스트 API

// QueryType
// ItemNewAll : 신간 전체 리스트
// ItemNewSpecial : 주목할 만한 신간 리스트,
// ItemEditorChoice : 편집자 추천 리스트,
// Bestseller : 베스트셀러
// BlogBest : 블로거 베스트셀러

export const getBookList = async (
  queryType: string,
  maxResults: number = 25,
  cover: string = "Big",
  searchTarget: string = "Book",
  categoryId?: string,
  year?: number,
  month?: number,
  week?: number,
) => {
  const response = await fetch(
    `${API_URL}/ItemList.aspx?ttbkey=${API_key}&QueryType=${queryType}&MaxResults=${maxResults}&Cover=${cover}&start=1&SearchTarget=${searchTarget}&CategoryId=${categoryId}&output=js&Version=20131101${queryType === "Bestseller" ? `&Year=${year}&Month=${month}&Week=${week}` : ""}`,
    {
      method: "GET",
    },
  );
  return response.json();
};

// 상품 조회 API

export const getBook = async (itemId: string, cover: string = "Big") => {
  const response = await fetch(
    `${API_URL}/ItemLookUp.aspx?ttbkey=${API_key}&ItemId=${itemId}&itemIdType=ItemId&cover=${cover}&output=js&Version=20131101&OptResult=ratingInfo,bestSellerRank`,
    {
      method: "GET",
    },
  );
  return response.json();
};
