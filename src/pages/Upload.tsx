import { useState } from 'react';
import { Upload as UploadIcon, FileText, CheckCircle, AlertCircle, X, Download } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function Upload() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const sampleData = [
    { field: 'date', type: 'Date', required: true, example: '2024-01-15' },
    { field: 'product', type: 'String', required: true, example: 'Product A' },
    { field: 'category', type: 'String', required: true, example: 'Electronics' },
    { field: 'city', type: 'String', required: true, example: 'New York' },
    { field: 'quantity_sold', type: 'Number', required: true, example: '150' },
    { field: 'price', type: 'Number', required: true, example: '99.99' },
    { field: 'discount', type: 'Number', required: false, example: '10' },
  ];

  const requirements = [
    'CSV file format only',
    'Maximum file size: 50MB',
    'Minimum 100 rows of historical data',
    'Date column must be in YYYY-MM-DD format',
    'All required fields must be present',
    'No missing values in required columns',
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
      showToast('Please upload a CSV file', 'error');
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      showToast('File size must be less than 50MB', 'error');
      return;
    }

    setFile(selectedFile);
    showToast('File selected successfully', 'success');
  };

  const handleUpload = async () => {
    if (!file) {
      showToast('Please select a file first', 'warning');
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user?.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('datasets')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('datasets')
        .getPublicUrl(fileName);

      const { error: dbError } = await supabase.from('datasets').insert({
        user_id: user?.id,
        name: file.name,
        file_url: publicUrl,
        row_count: 0,
        columns: [],
      });

      if (dbError) throw dbError;

      showToast('Dataset uploaded successfully!', 'success');
      setFile(null);
    } catch (error: any) {
      showToast(error.message || 'Failed to upload dataset', 'error');
    } finally {
      setUploading(false);
    }
  };

  const downloadSample = () => {
    const csv = `date,product,category,city,quantity_sold,price,discount
2024-01-01,Product A,Electronics,New York,150,99.99,10
2024-01-02,Product B,Clothing,Los Angeles,200,49.99,15
2024-01-03,Product C,Food,Chicago,300,19.99,5
2024-01-04,Product A,Electronics,Houston,180,99.99,10
2024-01-05,Product D,Home,Phoenix,120,79.99,20`;

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_dataset.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl font-bold text-white mb-2">Upload Data</h1>
          <p className="text-gray-400">Import your historical sales data for forecasting</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-12 transition-all ${
                  dragActive
                    ? 'border-blue-500 bg-blue-500/5'
                    : 'border-white/10 hover:border-white/20 bg-gray-950/50'
                }`}
              >
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <UploadIcon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Drop your CSV file here
                  </h3>
                  <p className="text-gray-400 mb-4">or click to browse</p>
                  <p className="text-sm text-gray-500">Maximum file size: 50MB</p>
                </div>
              </div>

              {file && (
                <div className="mt-6 bg-gray-950/50 border border-white/10 rounded-xl p-4 flex items-center justify-between animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{file.name}</p>
                      <p className="text-sm text-gray-400">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setFile(null)}
                    className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-300 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className="w-full mt-6 py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadIcon className="w-5 h-5" />
                    Upload Dataset
                  </>
                )}
              </button>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">Sample Dataset Structure</h3>
                <button
                  onClick={downloadSample}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-gray-300 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Sample
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Field</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Type</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Required</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.map((field, index) => (
                      <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 text-white font-medium">{field.field}</td>
                        <td className="py-3 px-4 text-gray-400">{field.type}</td>
                        <td className="py-3 px-4">
                          {field.required ? (
                            <span className="px-2 py-1 rounded-lg text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              Required
                            </span>
                          ) : (
                            <span className="px-2 py-1 rounded-lg text-xs font-medium bg-gray-500/10 text-gray-400 border border-gray-500/20">
                              Optional
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-gray-500 font-mono text-sm">{field.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                Requirements
              </h3>
              <ul className="space-y-3">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-400 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
              <AlertCircle className="w-8 h-8 text-blue-400 mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">Data Privacy</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your data is encrypted and securely stored. We never share your data with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
