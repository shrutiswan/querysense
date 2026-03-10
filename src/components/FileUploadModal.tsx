import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, FileSpreadsheet, FileText, Image } from "lucide-react";

interface FileUploadModalProps {
  open: boolean;
  onClose: () => void;
  onFileProcessed?: (fileName: string) => void;
}

export function FileUploadModal({ open, onClose, onFileProcessed }: FileUploadModalProps) {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string[][] | null>(null);

  const processFile = useCallback((file: File) => {
    setUploadedFile(file);
    // Mock CSV preview
    const mockPreview = [
      ["Region", "Month", "Revenue", "Units Sold"],
      ["North", "Jul", "$245,000", "1,230"],
      ["South", "Jul", "$189,000", "945"],
      ["East", "Jul", "$312,000", "1,560"],
      ["West", "Jul", "$278,000", "1,390"],
      ["North", "Aug", "$267,000", "1,335"],
    ];
    setTimeout(() => setPreview(mockPreview), 800);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleUseData = () => {
    if (uploadedFile) {
      onFileProcessed?.(uploadedFile.name);
      setUploadedFile(null);
      setPreview(null);
      onClose();
    }
  };

  const getFileIcon = (name: string) => {
    if (name.match(/\.csv$/i) || name.match(/\.xlsx?$/i)) return <FileSpreadsheet size={20} className="text-accent" />;
    if (name.match(/\.pdf$/i)) return <FileText size={20} className="text-accent" />;
    if (name.match(/\.(png|jpg|jpeg|gif)$/i)) return <Image size={20} className="text-accent" />;
    return <FileText size={20} className="text-accent" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-foreground/40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg mx-4 bg-background border border-border rounded-lg p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="font-display text-2xl font-bold text-foreground mb-1">Upload Your Data</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Upload your data files (CSV, Excel, PDF, or images) to start analyzing with Viz.
            </p>

            {!uploadedFile ? (
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                  dragOver ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                <p className="font-display font-medium text-foreground mb-1">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground">CSV, Excel, PDF, or image files</p>
                <input
                  id="file-input"
                  type="file"
                  accept=".csv,.xlsx,.xls,.pdf,.png,.jpg,.jpeg"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                  {getFileIcon(uploadedFile.name)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{uploadedFile.name}</p>
                    <p className="text-xs text-muted-foreground">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>

                {preview ? (
                  <>
                    <p className="text-sm font-display font-medium text-foreground">Data Preview</p>
                    <div className="overflow-x-auto rounded-lg border border-border">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-secondary">
                            {preview[0].map((h, i) => (
                              <th key={i} className="px-3 py-2 text-left font-medium text-foreground">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {preview.slice(1).map((row, i) => (
                            <tr key={i} className="border-t border-border">
                              {row.map((cell, j) => (
                                <td key={j} className="px-3 py-2 text-muted-foreground">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <button
                      onClick={handleUseData}
                      className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      Use This Data
                    </button>
                  </>
                ) : (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    <span className="ml-3 text-sm text-muted-foreground">Processing file…</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
