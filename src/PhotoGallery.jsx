function PhotoGallery({ photos, isLoading, error }) {
  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error}</div>;

  return photos.map(({ alt_description, id, urls: { regular } }) => (
    <img key={id} src={regular} alt={alt_description} />
  ));
}

export default PhotoGallery;
