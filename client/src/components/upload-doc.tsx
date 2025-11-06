import React, { useRef, useState } from "react";
import "./upload-doc-styles.css";

interface UploadDocProps {
  onFileSelected: (file: File | null) => void;
}

export const UploadDoc: React.FC<UploadDocProps> = ({ onFileSelected }) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleFile(file);
    } else {
      setFileName(null);
      setImagePreviewUrl(null);
      onFileSelected(null);
    }
  };

  const handleFile = (file: File) => {
    const file_name = (file as any).path || file.webkitRelativePath || file.name;
    setFileName(file_name);
    onFileSelected(file);

    if (file.type.startsWith("image/")) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreviewUrl(previewUrl);
    } else {
      setImagePreviewUrl(null);
    }
  };

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const uploadText = fileName ? `Selected file: ${fileName}` : "Drag and drop a file here, or";

  return (
    <div
      className={`upload-doc-container${dragActive ? " drag-active" : ""}`}
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        style={{ display: "none" }}
        onChange={handleChange}
        accept="image/*"
      />
      <p className={fileName ? "upload-doc-text-bold" : "upload-doc-text"}>
        {uploadText}
      </p>
      <button
        type="button"
        className="upload-doc-btn"
        onClick={handleButtonClick}
      >
        Browse for file
      </button>
      {imagePreviewUrl && (
        <img
          src={imagePreviewUrl}
          alt="Preview"
          className="upload-doc-preview"
        />
      )}
    </div>
  );
};