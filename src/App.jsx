
import { useEffect, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fileUrl = params.get("file");

    if (!fileUrl) {
      setError("No Excalidraw file URL provided.");
      return;
    }

    if (!fileUrl.startsWith("https://raw.githubusercontent.com/")) {
      setError("Only public GitHub raw file URLs are supported.");
      return;
    }

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load the Excalidraw file.");
        }

        return response.json();
      })
      .then((json) => {
        if (!Array.isArray(json.elements)) {
          throw new Error("Invalid Excalidraw file.");
        }

        setData(json);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="message">
        <h2>Unable to load drawing</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="message">
        Loading Excalidraw drawing...
      </div>
    );
  }

  return (
    <div className="viewer">
      <Excalidraw
        initialData={data}
        viewModeEnabled={true}
        ui={{
          disabled: {
            minimap: false,
          },
        }}
      />
    </div>
  );
}
