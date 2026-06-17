import axios from "axios";
import { useEffect, useState } from "react";
import { BsFillSunFill, BsFillMoonFill } from "react-icons/bs";
import SearchForm from "./SearchForm";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem("dark-mode");

    if (stored !== null) {
      return stored === "true";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [photos, setPhotos] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", isDarkMode);
    localStorage.setItem("dark-mode", isDarkMode);
  }, [isDarkMode]);

  const fetchPhotos = async (query) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            client_id: import.meta.env.VITE_ACCESS_KEY,
            query,
          },
        },
      );

      const photos = response.data.results;
      console.log(photos);

      setPhotos(photos);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos("cat");
  }, []);

  let content;

  if (isLoading) {
    content = <div>Loading...</div>;
  } else if (error) {
    content = <div>Error: {error}</div>;
  } else {
    content = photos.map(({ alt_description, id, urls: { regular } }) => (
      <img key={id} src={regular} alt={alt_description} />
    ));
  }

  return (
    <>
      <button onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? <BsFillSunFill /> : <BsFillMoonFill />}
      </button>

      <div>Unsplash Gallery</div>

      <SearchForm fetchPhotos={fetchPhotos} />

      {content}
    </>
  );
}

export default App;
