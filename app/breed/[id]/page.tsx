import React from "react";

export default async function BreedPage({
  params,
}: {
  params: { id: string };
}) {
  const [type, breedId] = params.id.split("-");
  if (!type || !breedId) return <p>Invalid breed ID</p>;

  const breedRes = await fetch(
    type === "dog"
      ? `https://api.thedogapi.com/v1/breeds/${breedId}`
      : `https://api.thecatapi.com/v1/breeds/${breedId}`
  );
  const breed = await breedRes.json();

  const imagesRes = await fetch(
    type === "dog"
      ? `https://api.thedogapi.com/v1/images/search?breed_ids=${breedId}&limit=5`
      : `https://api.thecatapi.com/v1/images/search?breed_ids=${breedId}&limit=5`
  );
  const imagesData = await imagesRes.json();
  const images: string[] = imagesData.slice(0, 3).map((d: any) => d.url);


  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">{breed.name}</h1>
      <p className="text-white-700 mb-2">
        <strong>Origin:</strong> {breed.origin || "Unknown"}
      </p>
      <p className="text-white-700 mb-2">
        <strong>Life span:</strong> {breed.life_span || "N/A"}
      </p>
      {breed.temperament && (
        <p className="text-white-700 mb-2">
          <strong>Temperament:</strong> {breed.temperament}
        </p>
      )}
      {breed.description && (
        <p className="text-white-700 mb-4">{breed.description}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((imgUrl, i) => (
          <img
            key={i}
            src={imgUrl}
            alt={breed.name}
            className="rounded-xl shadow w-full object-cover w-full h-full"
          />
        ))}
      </div>
    </main>
  );
}
