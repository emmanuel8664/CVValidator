import React, { useCallback } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

interface FileUploaderProps {
  files: File[];
  setFiles: (files: File[]) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ files, setFiles }) => {
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFiles = (Array.from(e.dataTransfer.files) as File[]).filter(
      file => file.type === 'application/pdf'
    );
    setFiles([...files, ...droppedFiles]);
  }, [files, setFiles]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = (Array.from(e.target.files) as File[]).filter(
        file => file.type === 'application/pdf'
      );
      setFiles([...files, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  return (
    <div className="h-full flex flex-col">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="flex-1 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer bg-white min-h-[250px]"
      >
        <label className="flex flex-col items-center cursor-pointer w-full h-full justify-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Arrastra tus CVs aquí</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-xs">
            Soporta múltiples archivos PDF. Escaneados o de texto.
            </p>
            <input
            type="file"
            multiple
            accept="application/pdf"
            className="hidden"
            onChange={handleFileInput}
            />
            <span className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-sm">
            Seleccionar Archivos
            </span>
        </label>
      </div>

      {files.length > 0 && (
        <div className="mt-6 bg-white p-4 rounded-xl border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center justify-between">
            <span>Archivos listos ({files.length})</span>
            <button onClick={() => setFiles([])} className="text-xs text-red-500 hover:text-red-700">Limpiar todo</button>
          </h4>
          <div className="max-h-48 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded-lg text-sm group">
                <div className="flex items-center gap-2 overflow-hidden">
                  <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="truncate text-gray-700">{file.name}</span>
                </div>
                <button
                  onClick={() => removeFile(idx)}
                  className="text-gray-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploader;