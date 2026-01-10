import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { mockDb } from "@/mocks/mockDb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();

  const listing = useMemo(() => {
    if (!id) return null;
    return mockDb.listings.find((l) => l.id === id) ?? null;
  }, [id]);

  if (!id) {
    return (
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">Listing Details</h2>
        <p className="text-sm opacity-70">Missing listing id in URL.</p>
        <Button asChild variant="outline">
          <Link to="/">Back to Feed</Link>
        </Button>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">Listing Details</h2>
        <p className="text-sm opacity-70">Listing "{id}" not found.</p>
        <Button asChild variant="outline">
          <Link to="/">Back to Feed</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button asChild variant="ghost">
        <Link to="/">← Back</Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>{listing.title}</CardTitle>
          <p className="text-sm opacity-70">{listing.author}</p>
        </CardHeader>

        <CardContent className="space-y-3">
          <img
            src={listing.coverUrl}
            alt={`${listing.title} cover`}
            className="w-full rounded-lg"
          />

          <div className="text-sm">
            <p>
              <span className="font-medium">City:</span> {listing.city}
            </p>
            <p>
              <span className="font-medium">Condition:</span>{" "}
              {listing.condition}
            </p>
          </div>

          {listing.description && (
            <p className="text-sm opacity-80">{listing.description}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
