import Button from "./common/Button";

export default function Search() {
  return (
    <div className="search-container">
      <input type="text" placeholder="Search" />
      <Button>검색</Button>
    </div>
  );
}
