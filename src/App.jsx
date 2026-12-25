
import { useEffect, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [hasFile, setHasFile] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fileUrl = params.get("file");

    if (!fileUrl) {
      return;
    }

    if (!fileUrl.startsWith("https://raw.githubusercontent.com/")) {
      setError("Only public GitHub raw file URLs are supported.");
      return;
    }

    setHasFile(true);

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

  if (hasFile && !data) {
    return (
      <div className="message">
        Loading Excalidraw drawing...
      </div>
    );
  }

  // Force minimap enabled
  const initialData = {
    elements: data?.elements || [],
    files: data?.files || {},
    appState: {
      ...(data?.appState || {}),
      minimapEnabled: true,
    },
  };

  return (
    <div className="viewer">
      {!hasFile && (
        <div>
        <div className="no-file-label">
          No File Chosen 
          Please Visit https://github.com/pavanpadavala2005?tab=repositories
        </div>
        <div>
          to Select Any Repository
        </div>
        </div>
      )}

      <Excalidraw
        initialData={initialData}
        viewModeEnabled={hasFile}
      />
    </div>
  );
}
