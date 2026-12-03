import { useNavigate, useParams } from "react-router";
import useSWR from "swr";
import Comments from "../Comments/Comments";
import ColorPalette from "../ColorPalette/ColorPalette";

// 1. API URL
const API_URL = "https://example-apis.vercel.app/api/art";

// 2. Fetcher function
const fetcher = (url: string) =>
  fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch artworks");
    }
    return response.json();
  });

// 3. Define the artwork type
type ArtPiece = {
  slug: string;
  name: string;
  artist: string;
  year: string;
  genre: string;
  imageSource: string;
  colors: string[];
};

// 4. Details page component
export default function ArtPieceDetails() {
  // Read slug from URL
  const { slug } = useParams();
  const navigate = useNavigate();

  // Fetch artwork data
  const { data, error, isLoading } = useSWR<ArtPiece[]>(API_URL, fetcher);

  // Show loading message
  if (isLoading) {
    return <p>Loading artwork...</p>;
  }

  // Show error message
  if (error) {
    return <p>Something went wrong while loading the artwork.</p>;
  }

  // Find artwork matching the URL slug
  const artPiece = data?.find((piece) => piece.slug === slug);

  // Handle unknown slug
  if (!artPiece) {
    return <p>Art piece not found.</p>;
  }

  // Display artwork details
  return (
    <section className="details">
      <button onClick={() => navigate("/")}>Back</button>

      <h2>{artPiece.name}</h2>

      <img src={artPiece.imageSource} alt={artPiece.name} />

      <p>Artist: {artPiece.artist}</p>
      <p>Year: {artPiece.year}</p>
      <p>Genre: {artPiece.genre}</p>

      <ColorPalette colors={artPiece.colors} />

      <Comments slug={artPiece.slug} />
    </section>
  );
}
