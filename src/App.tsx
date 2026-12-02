import "./styles.css";
import { Routes, Route } from "react-router";
import ArtPieceDetails from "./Components/ArtPieceDetails/ArtPieceDetails";

export default function App() {
  return (
    <main>
      <h1>Art Gallery</h1>

      <Routes>
        <Route path="/art-pieces/:slug" element={<ArtPieceDetails />} />
      </Routes>
    </main>
  );
}
