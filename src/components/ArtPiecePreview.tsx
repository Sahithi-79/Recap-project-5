import type { ArtPiece } from "../types.ts";
import { Link } from "react-router";

type ArtPiecePreviewProps = {
  artwork: ArtPiece;
};

export function ArtPiecePreview({ artwork }: ArtPiecePreviewProps) {
  return (
    <article className="art-piece">
      <Link to={`/art-pieces/${artwork.slug}`}>
        <img src={artwork.imageSource} alt={artwork.name} />
        <h2>
          "{artwork.name}" by {artwork.artist}
        </h2>
      </Link>
      <p></p>
    </article>
  );
}
