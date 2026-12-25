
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

    if (!fileUrl) return;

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
    return <div className="message">Loading Excalidraw drawing...</div>;
  }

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
        <div className="welcome-overlay">
          <div className="welcome-card">

            <div className="github-icon">
              <svg
                viewBox="0 0 24 24"
                width="34"
                height="34"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.95.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </div>

            <span className="welcome-badge">
              EXCALIDRAW VIEWER
            </span>

            <h1>No File Chosen</h1>

            <p className="welcome-description">
              Ready to explore your drawings?
              Visit my GitHub repositories and
              choose an Excalidraw file to view.
            </p>

            <a
              className="github-button"
              href="https://github.com/pavanpadavala2005?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.95.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>

              Explore My Repositories

              <span className="button-arrow">↗</span>
            </a>

            <div className="welcome-footer">
              <span className="status-dot"></span>
              Waiting for an Excalidraw file
            </div>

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
