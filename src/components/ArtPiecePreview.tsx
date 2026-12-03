import type { ArtPiece } from "../types.ts";

type ArtPiecePreviewProps = {
    artwork: ArtPiece;
}

export function ArtPiecePreview({ artwork }: ArtPiecePreviewProps) {
    return (
    <article className="art-piece">
        <img src={artwork.imageSource} alt={artwork.name}></img>
        <h2>"{artwork.name}" by {artwork.artist}</h2>
        <p></p>
    </article>)
}