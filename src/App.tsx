import { Routes, Route } from "react-router-dom";
import "./App.css";
import "./Search.css";
import Home from "./page/Home.tsx";
import Header from "./components/layout/Header.tsx";
import Footer from "./components/layout/Footer.tsx";
import Login from "./page/Login.tsx";
import Register from "./page/Register.tsx";
import NotFound from "./components/NotFound.tsx";
import BooksLayout from "./components/layout/BooksLayout.tsx";
import AllBooks from "./page/AllBooks.tsx";
import { useState } from "react";
import PrivateRoute from "./components/common/PrivateRoute.tsx";
import AuthLayout from "./components/layout/AuthLayout.tsx";
import Domestic from "./page/Domestic.tsx";
import Overseas from "./page/Overseas.tsx";
import EBook from "./page/EBook.tsx";
import Music from "./page/Music.tsx";
import Search from "./page/Search.tsx";

// 알라딘 API
// 상품 검색: aladin.co.kr/ttb/api/ItemSearch.aspx
// 상품 리스트: aladin.co.kr/ttb/api/ItemList.aspx
// 상품 조회: aladin.co.kr/ttb/api/ItemLookUp.aspx

// 0. Header, footer 필수
// 0-1. Header에 메뉴, 장바구니, 로그인, 로그아웃, 회원가입, 한국어/english 의 버튼, 검색창이 포함있어야한다.
// 0-1-1. 메뉴의 구성 "베스트셀러/신간/분류" 클릭시 해당 페이지로 이동
// 0-1-2. 장바구니 클릭시 장바구니 페이지로 이동
// 0-1-3."한국어 / english" 중 현재 언어표시, 클릭시 -> 드롭박스 한국어 / english 클릭시 -> 모든 페이지의 해당하는 언어로 변경 및 페이지 이동시 유지 (모바일표시 - ko/en)
// 0-1-4. 로그인 클릭시 로그인 페이지로 이동
// 0-1-5. 회원가입 클릭시 회원가입 페이지로 이동
// 0-1-6. 검색창 input (모바일일 때는 숨었다 검색 아이콘 클릭시 input open)

// 메인 화면 - 책 가판대 느낌의 UI. 우측 아래 화살표 버튼을 표시해 슬라이딩 하면서 다음 화면으로 넘어간다.
// 1-1. 다음 화면의 구성은 베스트셀러/신간/분류(5개씩), 카테고리마다 "+더보기"버튼 O, 클릭시 해당카테고리 페이지로 이동
// 카테고리별 전체 페이지
// 2-1. 일반적인 도서 리스트(이미지(hover시 => 찜-하트아이콘, 장바구니 추가-'+' 아이콘, 별점-별아이콘1개와 별점표시 ) / 도서명 / 가격) 클릭시 해당 도서의 상세페이지로 이동
// 2-2. 필터 - 장르별(클릭시 해당 카테고리에 등록되어있는 모든 장르중 선택), 가격 (클릭시 최소 - 최대 선택) , 추천수 (클릭시 별 1 -5개)
// 상세페이지
// 3-1. 메인 이미지와 사이드
// 3-2. 하단 도서 상세 설명
// 3-3. 리뷰 (이미지 포함) - 본인 리뷰 수정 및 삭제 가능
// 장바구니 페이지 - tap(장바구니 / 결제 정보) -> 구매상세 페이지(이름, 배송지 결제 정보에 필요한 정보) - 포트원 api 사용 -> 구매완료 Toast 및 결제정보 탭으로 이동
// 4-1. tap-장바구니
// 4-1-1. 해당 도서의 checkBox 선택된 도서만 결제.
// 4-1-2. checkBox 전체 선택/전체 해제 버튼
// 4-1-3. checkBox로 선택된 도서 최종 금액 표시
// 4-1-4. "결제" 버튼 클릭시 구매 상세 페이지로 이동
// 4-2. tap-결제 정보
// 4-2-1. 날짜별 주문 목록, 주문 검색, 주문 날짜 필터
// 4-2-2. "구매 확정" 이후 리뷰 작성 가능,(api에 등록 x, 프로젝트 내 추가 등록) 리뷰작성 - 모달창

function App() {
  const [auth, setAuth] = useState(true);

  return (
    <>
      <Header auth={auth} setAuth={setAuth} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login setAuth={setAuth} />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route path="search" element={<Search />} />

        <Route element={<BooksLayout />}>
          <Route path="all-books" element={<AllBooks />} />
          <Route path="book/:id" element={<PrivateRoute auth={auth} />} />
        </Route>

        <Route path="domestic" element={<Domestic />} />
        <Route path="overseas" element={<Overseas />} />
        <Route path="e-book" element={<EBook />} />
        <Route path="music" element={<Music />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
