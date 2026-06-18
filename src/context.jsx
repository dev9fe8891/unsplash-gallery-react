import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem("dark-mode");

    if (stored !== null) {
      return stored === "true";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [searchTerms, setSearchTerms] = useState("cat");

  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", isDarkMode);
    localStorage.setItem("dark-mode", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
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

    fetchPhotos();
  }, [searchTerms]);

  return (
    <AppContext.Provider
      value={{
        isDarkMode,
        setIsDarkMode,
        setSearchTerms,
        photos,
        isLoading,
        error,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
