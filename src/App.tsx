import "./styles.css";
import type {ArtPiece} from "./types.ts";
import useSWR from "swr";

const URL = "https://example-apis.vercel.app/api/art";
async function fetcher(url: string): Promise<ArtPiece[]> {
const response = await fetch(url);
if (!response.ok) {
  throw new Error("Failed to fetch art pieces");
}
const data = await response.json();
return data;
}

export default function App() {
  const { data, isLoading, error } = useSWR(URL, fetcher);
  return (
    <main>
      <h1>Art Gallery</h1>
      <p>Start building your app here.</p>
    </main>
  );
}
