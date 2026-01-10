import { mockDb } from "@/mocks/mockDb";
import { BookCard } from "@/components/BookCard";

export default function Feed() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Available books</h1>
        <p className="text-sm opacity-70">
          Browse listings and open a book to request an exchange.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockDb.listings.map((listing) => (
          <BookCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
