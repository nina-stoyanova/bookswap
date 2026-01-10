export type ID = string;

export type BookListing = {
  id: ID;
  title: string;
  author: string;
  city: string;
  condition: "new" | "good" | "used" | "worn";
  description?: string;
  coverUrl: string;
};

export const mockDb = {
  listings: [
    {
      id: "listing_1",
      title: "Clean Code",
      author: "Robert C. Martin",
      city: "Plovdiv",
      condition: "good",
      description: "Класика за clean coding практики.",
      coverUrl: "https://picsum.photos/seed/cleancode/800/500",
    },
    {
      id: "listing_2",
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt, David Thomas",
      city: "Sofia",
      condition: "used",
      description: "Практични принципи за програмисти.",
      coverUrl: "https://picsum.photos/seed/pragmatic/800/500",
    },
  ] satisfies BookListing[],
};
