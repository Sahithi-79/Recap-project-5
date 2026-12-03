import "./styles.css";
import type { ArtPiece } from "./types.ts";
import useSWR from "swr";
import { ArtGalleryList } from "./components/ArtGalleryList";
import ArtPieceDetails from "./Components/ArtPieceDetails/ArtPieceDetails";
import { Routes, Route } from "react-router";
import { Spotlight } from "./components/Spotlight";
import { Navigation } from "./components/Navigation";

const URL = "https://example-apis.vercel.app/api/art";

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
        <Route path="/" element={<Spotlight artworks={data} />} />

        <Route
          path="/art-pieces"
          element={<ArtGalleryList artworks={data} />}
        />

        <Route
          path="/art-pieces/:slug"
          element={<ArtPieceDetails artworks={data} />}
        />

        <Route
          path="*"
          element={<p>Page not found</p>}
        />

        
      </Routes>
      <Navigation />
    </main>
  );
}
