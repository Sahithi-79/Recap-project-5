import { ArtPiece } from "../types";

function getRandomArtwork(artworks: ArtPiece[]): ArtPiece | undefined {
    const artworksLength = artworks.length;
    const randomIndex = Math.floor(Math.random() * artworksLength);
    return artworks[randomIndex];
}

type SpotlightProps = {
    artworks: ArtPiece[];
}

export function Spotlight({ artworks }: SpotlightProps) {
    const selectedArtwork = getRandomArtwork(artworks);
        if (!selectedArtwork) {
            return <p>No artwork available</p>
    }
    return (
        <section>
            <img src={selectedArtwork.imageSource} alt={selectedArtwork.name}></img>
            <p>{selectedArtwork.artist}</p>
        </section>
    )
}