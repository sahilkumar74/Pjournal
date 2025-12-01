// /client/src/components/ImageUploader.jsx
import { useState } from 'react';
import { Upload } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function ImageUploader({ onImageAdd }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      setUploading(true);
      const res = await API.post('/uploads/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onImageAdd(res.data.url);
      toast.success('Image uploaded!');
    } catch (err) {
      toast.error('Upload failed');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) uploadFile(file);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) uploadFile(file);
  };

  return (
    <motion.div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      className={`border-2 border-dashed rounded-lg p-3 text-center transition text-xs glass ${dragOver ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105' : 'border-gray-300'}`} // Added glass and scale animation
      whileHover={{ scale: 1.05 }}
    >
      {uploading ? (
        <p className="animate-pulse">Uploading...</p>
      ) : (
        <>
          <Upload className="w-5 h-5 mx-auto mb-1 text-gray-400" />
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" id="img-upload" />
          <label htmlFor="img-upload" className="cursor-pointer text-blue-600 hover:underline">Image</label>
        </>
      )}
    </motion.div>
  );
}