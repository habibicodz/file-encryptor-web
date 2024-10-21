import styles from "./App.module.css";

import ReactIcon from "../src/assets/react.svg";
import { useEffect, useState } from "react";

function App() {
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    (document.getElementById("inputFile"))!.addEventListener('change', (event: Event) => {
      const input = event.target as HTMLInputElement;
      const selectedFile = input.files?.[0];
      if (selectedFile == null) {
        setFile(null);
      } else {
        setFile(selectedFile);
      }
    });
  }, []);

  function openFileChooser(): void {
    document.getElementById("inputFile")!.click();
  }

  return (
    <div className={styles.App}>
      <div className={styles.fileOpenContainer}>
        <input id="inputFile" className={styles.hidden} type="file" />
        <p className={styles.selectedFileDescription}>
          {(file == null) ? 'Select file: ' : file!.webkitRelativePath}
        </p>
        <img
          className={styles.openFileButton}
          src={ReactIcon}
          onClick={() => {
            openFileChooser();
          }}
        />
      </div>
    </div>
  );
}

export default App;
