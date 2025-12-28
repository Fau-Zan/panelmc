'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  modified: string;
  path: string;
}

export default function FilesPage() {
  const router = useRouter();
  const [currentPath, setCurrentPath] = useState('/servers');
  const [files, setFiles] = useState<FileItem[]>([
    { id: '1', name: 'survival', type: 'folder', modified: '2025-12-28', path: '/servers/survival' },
    { id: '2', name: 'creative', type: 'folder', modified: '2025-12-28', path: '/servers/creative' },
    { id: '3', name: 'config.yml', type: 'file', size: '2.3 KB', modified: '2025-12-27', path: '/servers/config.yml' },
  ]);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [fileContent, setFileContent] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleFileClick = (file: FileItem) => {
    if (file.type === 'folder') {
      setCurrentPath(file.path);
    } else {
      setSelectedFile(file);
      setFileContent(`# ${file.name}\n\n[File content would be loaded here]\n\nLast modified: ${file.modified}`);
    }
  };

  const handleUpload = () => {
    alert('File upload dialog would open here');
  };

  const handleSave = () => {
    if (selectedFile) {
      alert(`Saved ${selectedFile.name}`);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">📁 File Manager</h1>
            <p className="text-xs text-muted-foreground mt-0.5">{currentPath}</p>
          </div>
          <button onClick={handleUpload} className="btn-primary text-sm">
            ⬆️ Upload File
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* File Browser */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-lg font-bold mb-4">Files & Folders</h2>

              <div className="space-y-2">
                {files.map(file => (
                  <div
                    key={file.id}
                    onClick={() => handleFileClick(file)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedFile?.id === file.id
                        ? 'bg-primary/20 border border-primary'
                        : 'hover:bg-muted border border-border'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{file.type === 'folder' ? '📁' : '📄'}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.type === 'file' ? file.size : 'Folder'}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* File Editor */}
          <div className="lg:col-span-2">
            {selectedFile ? (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold">{selectedFile.name}</h2>
                    <p className="text-xs text-muted-foreground">Modified: {selectedFile.modified}</p>
                  </div>
                  <button onClick={handleSave} className="btn-primary text-sm">
                    💾 Save
                  </button>
                </div>

                <div className="bg-black/30 border border-border rounded-lg p-4 mb-4">
                  <textarea
                    value={fileContent}
                    onChange={(e) => setFileContent(e.target.value)}
                    className="w-full h-96 bg-transparent text-sm font-mono text-gray-300 resize-none focus:outline-none"
                    placeholder="File content..."
                  />
                </div>

                <div className="flex gap-2">
                  <button className="btn-primary flex-1">
                    💾 Save Changes
                  </button>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="btn-secondary flex-1"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <p className="text-muted-foreground mb-4">Select a file to view or edit</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
