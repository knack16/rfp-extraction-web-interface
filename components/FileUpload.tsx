
import React, { useState, useCallback, useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { FileIcon } from './icons/FileIcon';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };
  
  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const borderStyle = isDragging ? 'border-blue-500' : 'border-gray-600';

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`w-full p-8 border-2 ${borderStyle} border-dashed rounded-xl text-center transition-colors duration-300 bg-gray-900/50`}
      >
        <div className="flex flex-col items-center">
          <UploadIcon className="w-16 h-16 text-gray-500 mb-4" />
          <p className="text-lg font-semibold text-gray-300">
            Drag & drop your RFP document here
          </p>
          <p className="text-gray-500">or</p>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.docx"
          />
          <button
            type="button"
            onClick={handleBrowseClick}
            className="mt-2 text-blue-400 hover:text-blue-300 font-semibold"
          >
            browse for a file
          </button>
          <p className="text-xs text-gray-600 mt-2">Supports PDF and DOCX files</p>
        </div>
      </div>
      
      {selectedFile && (
          <div className="mt-6 w-full max-w-md">
              <div className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                  <div className="flex items-center space-x-3">
                      <FileIcon className="w-6 h-6 text-gray-400" />
                      <span className="text-gray-300 truncate">{selectedFile.name}</span>
                  </div>
                   <button
                        onClick={handleUploadClick}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                        disabled={!selectedFile}
                    >
                        Analyze
                    </button>
              </div>
          </div>
      )}

    </div>
  );
};

export default FileUpload;
