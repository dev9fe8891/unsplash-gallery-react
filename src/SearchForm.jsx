function SearchForm({ fetchPhotos }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const query = e.target.elements.query.value;

    if (!query) return;

    fetchPhotos(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="query" placeholder="cat" />
      <button type="submit">search</button>
    </form>
  );
}

export default SearchForm;
