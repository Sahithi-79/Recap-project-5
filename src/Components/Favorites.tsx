import type { ArtPiece, ArtPieceInfo } from "../types.js";
import { ArtGalleryList } from "./ArtGalleryList.js";

type FavoritesProps = {
  artworks: ArtPiece[];
  artPiecesInfo?: ArtPieceInfo[];
  onToggleFavorite: (slug: string) => void;
};

export function Favorites({
  artworks,
  artPiecesInfo = [],
  onToggleFavorite,
}: FavoritesProps) {
  function isFavorite(slug: string): boolean {
    return Boolean(
      artPiecesInfo.find((info) => info.slug === slug)?.isFavorite
    );
  }

  const favoriteArtworks = artworks.filter((artwork) =>
    isFavorite(artwork.slug)
  );

  if (favoriteArtworks.length === 0) {
    return <p>No favorite art pieces yet.</p>;
  }

  return (
    <ArtGalleryList
      artworks={favoriteArtworks}
      artPiecesInfo={artPiecesInfo}
      onToggleFavorite={onToggleFavorite}
    />
  );
}
