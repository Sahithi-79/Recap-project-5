import { useNavigate, useParams } from "react-router";
import type { ArtPiece } from "../types.js";
import Comments from "./Comments/Comments";
import ColorPalette from "./ColorPalette/ColorPalette";

type ArtPieceDetailsProps = {
  artworks: ArtPiece[];
};

export default function ArtPieceDetails({ artworks }: ArtPieceDetailsProps) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const artPiece = artworks.find((piece) => piece.slug === slug);

  if (!artPiece) {
    return <p>Art piece not found.</p>;
  }

  return (
    <section className="details">
      <button onClick={() => navigate("/art-pieces")}>Back</button>

      <h2>{artPiece.name}</h2>

      <img src={artPiece.imageSource} alt={artPiece.name} />

      <p>Artist: {artPiece.artist}</p>
      <p>Year: {artPiece.year}</p>
      <p>Genre: {artPiece.genre}</p>

      <ColorPalette colors={artPiece.colors} />

      <Comments key={artPiece.slug} slug={artPiece.slug} />
    </section>
  );
}
