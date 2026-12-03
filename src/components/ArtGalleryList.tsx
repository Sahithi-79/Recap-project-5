import type { ArtPiece } from "../types.ts";
import { ArtPiecePreview } from "./ArtPiecePreview";

type ArtGalleryListProps = {
  artworks: ArtPiece[];
};

export function ArtGalleryList({ artworks }: ArtGalleryListProps) {
  return (
    <ul className="art-list">
      {artworks.map((artwork) => (
        <li key={artwork.slug}><ArtPiecePreview artwork={artwork}></ArtPiecePreview></li>
      ))}
    </ul>
  );
}
