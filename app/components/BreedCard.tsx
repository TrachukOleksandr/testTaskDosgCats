import Link from "next/link";

type BreedCardProps = {
  id: string;
  name: string;
  imageUrl: string;
};

export default function BreedCard({ id, name, imageUrl }: BreedCardProps) {
  return (
    <Link href={`/breed/${id}`}>
      <div className="rounded-2xl shadow-md hover:shadow-xl transition p-4 cursor-pointer bg-white">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />
        <h3 className="text-lg font-semibold text-center">{name}</h3>
      </div>
    </Link>
  );
}
