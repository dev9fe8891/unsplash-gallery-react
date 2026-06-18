import { useAppContext } from "./context";

function PhotoGallery() {
  const { photos, isLoading, error } = useAppContext();

  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error}</div>;

  if (photos.length === 0) return <div>No photos found.</div>;

  return photos.map(({ alt_description, id, urls: { regular } }) => (
    <img key={id} src={regular} alt={alt_description} />
  ));
}

export default PhotoGallery;
