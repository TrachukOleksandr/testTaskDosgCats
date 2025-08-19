type BreedGalleryProps = {
  images: { url: string }[];
};

export default function BreedGallery({ images }: BreedGalleryProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {images.map((img, i) => (
        <img
          key={i}
          src={img.url}
          alt={`Breed image ${i + 1}`}
          className="w-full h-48 object-cover rounded-xl shadow-md"
        />
      ))}
    </div>
  );
}
