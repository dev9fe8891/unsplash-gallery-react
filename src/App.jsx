import axios from "axios";
import { useEffect, useState } from "react";
import SearchForm from "./SearchForm";
import Header from "./Header";
import PhotoGallery from "./PhotoGallery";

function App() {
  const [searchTerms, setSearchTerms] = useState("cat");

  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPhotos = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            client_id: import.meta.env.VITE_ACCESS_KEY,
            query: searchTerms,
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
    fetchPhotos();
  }, [searchTerms]);

  return (
    <>
      <Header />

      <SearchForm setSearchTerms={setSearchTerms} />

      <PhotoGallery
        photos={photos}
        isLoading={isLoading}
        error={error}
        fetchPhotos={fetchPhotos}
      />
    </>
  );
}

export default App;
