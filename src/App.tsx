import styles from "./App.module.css";

import ReactIcon from "../src/assets/react.svg";
import { useEffect, useState } from "react";
import FileProgressState from "./state/FileProgressState";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [progressState, setProgressState] = useState<FileProgressState>(
    new FileProgressState(false)
  );

  useEffect(() => {
    document
      .getElementById("inputFile")!
      .addEventListener("change", (event: Event) => {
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

  async function processFile(): Promise<void> {
    setProgressState(progressState.copy(true, "Encrypting..."));
    if (file == null) {
      alert("No file is selected");
      return;
    }

    const reader = file!.stream().getReader();
    await reader
      .read()
      .then(async function processChunk({
        value,
        done,
      }: {
        done: boolean;
        value?: Uint8Array;
      }) {
        if (done) {
          return;
        }

        console.log(`Files bytes: ${value?.buffer}`);
        await reader.read().then(processChunk);
      });
  }

  return (
    <>
      <div
        className="progress"
        style={{
          display: "flex",
          position: "fixed",
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 100,
          visibility: progressState.running ? "visible" : "hidden",
        }}
      >
        <h1 className="">
        {progressState.operation}
        </h1>
      </div>
      <div className={styles.App}>
        <div className={styles.fileOpenContainer}>
          <input id="inputFile" className={styles.hidden} type="file" />
          <p className={styles.selectedFileDescription}>
            {file == null ? "Select file: " : file!.name}
          </p>
          <img
            className={styles.openFileButton}
            src={ReactIcon}
            onClick={openFileChooser}
          />
        </div>

        <div
          className={styles.buttonsContainer}
          style={{
            visibility: file == null ? "hidden" : "visible",
          }}
        >
          <button
            className={styles.operationButton}
            style={{ flex: 1, marginRight: "5px" }}
            onClick={() => {
              processFile().finally(() => {
                setTimeout(() => {
                  console.log("file is done");
                  setProgressState(progressState.copy(false));
                }, 1000);
              });
            }}
          >
            Encrypt
          </button>
          <button
            className={styles.operationButton}
            style={{ flex: 1, marginLeft: "5px" }}
          >
            Decrypt
          </button>
        </div>
      </div>
    </>
  );
}
