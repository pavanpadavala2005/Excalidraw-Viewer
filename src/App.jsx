
import { useEffect, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fileUrl = params.get("file");

    if (!fileUrl) {
      setError("Please provide an Excalidraw file URL.");
      return;
    }

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load drawing.");
        }
        return response.json();
      })
      .then((json) => setData(json))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div style={{ padding: 30 }}>{error}</div>;
  }

  if (!data) {
    return <div style={{ padding: 30 }}>Loading drawing...</div>;
  }

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <Excalidraw
        initialData={data}
        viewModeEnabled={true}
      />
    </div>
  );
}
