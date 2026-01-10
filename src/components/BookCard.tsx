import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BookListing } from "@/mocks/mockDb";

type BookCardProps = {
  listing: BookListing;
};

export function BookCard({ listing }: BookCardProps) {
  return (
    <Card className="overflow-hidden">
      <img
        src={listing.coverUrl}
        alt={`${listing.title} cover`}
        className="h-40 w-full object-cover"
        loading="lazy"
      />

      <CardHeader className="space-y-1">
        <CardTitle className="text-lg">{listing.title}</CardTitle>
        <p className="text-sm opacity-70">{listing.author}</p>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="text-sm">
          <p>
            <span className="font-medium">City:</span> {listing.city}
          </p>
          <p>
            <span className="font-medium">Condition:</span> {listing.condition}
          </p>
        </div>

        <Button asChild variant="outline" className="w-full">
          <Link to={`/listing/${listing.id}`}>View details</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
