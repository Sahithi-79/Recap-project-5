import "./styles.css";
import { useEffect, useState } from "react";
import type { ArtPiece, ArtPieceInfo } from "./types.ts";
import useSWR from "swr";
import { ArtGalleryList } from "./Components/ArtGalleryList";
import ArtPieceDetails from "./Components/ArtPieceDetails";
import { Routes, Route } from "react-router";
import { Spotlight } from "./Components/Spotlight";
import { Navigation } from "./Components/Navigation";

import { Favorites } from "./Components/Favorites";

const URL = "https://example-apis.vercel.app/api/art";
const FavoritesStorageKey = "art-pieces-info";

async function fetcher(url: string): Promise<ArtPiece[]> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch art pieces");
  }

  const apiResult = await response.json();
  return apiResult;
}

export default function App() {
  const { data, isLoading, error } = useSWR(URL, fetcher);
const [artPiecesInfo, setArtPiecesInfo] = useState<ArtPieceInfo[]>(() => {
  try {
    const saved = localStorage.getItem(FavoritesStorageKey);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem(FavoritesStorageKey, JSON.stringify(artPiecesInfo));
}, [artPiecesInfo]);

  function handleToggleFavorite(slug: string) {
    setArtPiecesInfo((prevInfo) => {
      const existing = prevInfo.find((item) => item.slug === slug);
      if (existing) {
        return prevInfo.map((item) =>
          item.slug === slug ? { ...item, isFavorite: !item.isFavorite } : item
        );
      }
      return [...prevInfo, { slug, isFavorite: true }];
    });
  }

  if (isLoading) {
    return <p>Loading artwork...</p>;
  }

  if (error) {
    return <p>Error retrieving artwork</p>;
  }

  if (!data) {
    return <p>No data</p>;
  }

  return (
    <main>
      <h1>Art Gallery</h1>
      <Routes>
        <Route path="/" element={<Spotlight artworks={data} 
        artPiecesInfo={artPiecesInfo}
          onToggleFavorite={handleToggleFavorite}
    />
        } />
    
        <Route
          path="/art-pieces"
          element={
            <ArtGalleryList
              artworks={data}
              artPiecesInfo={artPiecesInfo}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />

        <Route
          path="/art-pieces/:slug"
          element={<ArtPieceDetails artworks={data} />}
        />

        <Route path="*" element={<p>Page not found</p>} />

        <Route
          path="/favorites"
          element={
            <Favorites
              artworks={data}
              artPiecesInfo={artPiecesInfo}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
      </Routes>

      <Navigation />
    </main>
  );
}
