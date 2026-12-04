import type { ArtPiece } from "../types.js";
import { Link } from "react-router";
import { FavoriteButton } from "./FavoriteButton.js";

type ArtPiecePreviewProps = {
  artwork: ArtPiece;
  isFavorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
};

export function ArtPiecePreview({
  artwork,
  isFavorite = false,
  onToggleFavorite,
}: ArtPiecePreviewProps) {
  return (
    <article className="art-piece">
      <Link to={`/art-pieces/${artwork.slug}`}>
        <img src={artwork.imageSource} alt={artwork.name} />
        <h2>
          "{artwork.name}" by {artwork.artist}
        </h2>
      </Link>
      {onToggleFavorite && (
        <FavoriteButton
          isFavorite={isFavorite}
          onToggleFavorite={() => onToggleFavorite(artwork.slug)}
        />
      )}
      <p></p>
    </article>
  );
}
