import { useAppContext } from "./context";

function SearchForm() {
  const { setSearchTerms } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const query = e.target.elements.query.value.trim();

    if (!query) return;

    setSearchTerms(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="query" placeholder="cat" />
      <button type="submit">search</button>
    </form>
  );
}

export default SearchForm;
