import type { ArtPiece, ArtPieceInfo } from "../types.js";
import { ArtPiecePreview } from "./ArtPiecePreview.js";

type ArtGalleryListProps = {
  artworks: ArtPiece[];
  artPiecesInfo?: ArtPieceInfo[];
  onToggleFavorite?: (slug: string) => void;
};

export function ArtGalleryList({
  artworks,
  artPiecesInfo = [],
  onToggleFavorite,
}: ArtGalleryListProps) {
  return (
    <ul className="art-list">
      {artworks.map((artwork) => {
        const isFavorite = Boolean(
          artPiecesInfo.find((info) => info.slug === artwork.slug)?.isFavorite
        );

        return (
          <li key={artwork.slug}>
            <ArtPiecePreview
              artwork={artwork}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </li>
        );
      })}
    </ul>
  );
}
