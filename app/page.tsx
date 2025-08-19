import Link from "next/link";

type Breed = {
  id: string;
  name: string;
  image?: { url: string };
  reference_image_id?: string;
};

async function getBreeds(): Promise<{ dogs: Breed[]; cats: Breed[] }> {
  const [dogsRes, catsRes] = await Promise.all([
    fetch("https://api.thedogapi.com/v1/breeds").then(r => r.json()),
    fetch("https://api.thecatapi.com/v1/breeds").then(r => r.json())
  ]);

  const dogs = dogsRes.sort(() => 0.5 - Math.random()).slice(0, 6);
  const cats = catsRes.sort(() => 0.5 - Math.random()).slice(0, 6);
  return { dogs, cats };
}

export default async function HomePage() {
  const { dogs, cats } = await getBreeds();
  console.log(dogs)

  const breeds = [
    ...dogs.map((b: Breed) => ({ ...b, type: "dog" })),
    ...cats.map((b: Breed) => ({ ...b, type: "cat" }))
  ];

  return (
    <main className="p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {breeds.map(breed => {
        const imgUrl =
          breed.image?.url ||
          (breed.reference_image_id
            ? `https://cdn2.the${breed.type}api.com/images/${breed.reference_image_id}.jpg`
            : null);

        return (
          <Link
          key={breed.id}
          href={`/breed/${breed.type}-${breed.id}`}
          className="relative bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition h-80"
        >
          {imgUrl ? (
            <img
              src={imgUrl}
              alt={breed.name}
              className="w-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              No image
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-3 text-lg font-semibold">
            {breed.name}
          </div>
        </Link>
        
        );
      })}
    </main>
  );
}

