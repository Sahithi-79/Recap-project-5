
import { useState } from "react";
import type { ArtPiece, ArtPieceInfo } from "../types";
import { FavoriteButton } from "./FavoriteButton";

function getRandomArtwork(artworks: ArtPiece[]): ArtPiece | undefined {
    const artworksLength = artworks.length;
    const randomIndex = Math.floor(Math.random() * artworksLength);
    return artworks[randomIndex];
}

type SpotlightProps = {
    artworks: ArtPiece[];
    artPiecesInfo?: ArtPieceInfo[];
  onToggleFavorite?: (slug: string) => void;
}

export function Spotlight({ artworks , artPiecesInfo = [], onToggleFavorite }: SpotlightProps) {
    const [selectedArtwork] = useState(() => getRandomArtwork(artworks));
        if (!selectedArtwork) {
            return <p>No artwork available</p>
    }
    const isFavorite = Boolean(
    artPiecesInfo.find((info) => info.slug === selectedArtwork.slug)?.isFavorite
  );
    return (
        <section className="art-piece spotlight">
            <img src={selectedArtwork.imageSource} alt={selectedArtwork.name} />
            {onToggleFavorite && (
        <FavoriteButton
          isFavorite={isFavorite}
          onToggleFavorite={() => onToggleFavorite(selectedArtwork.slug)}
        />
        )}
            <p>{selectedArtwork.artist}</p>
    </section>
 
    );


}
