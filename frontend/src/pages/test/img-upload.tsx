import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ImageUpload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setSD] = useState("");
  const [endDate, setED] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('startDate', startDate);
      formData.append('endDate', endDate);

      if (selectedFile) {
        formData.append('image-file', selectedFile);
      }

      const response = await fetch("http://localhost:3000/api/create-survey", {
        method: "POST",
        body: formData,
      });

      const responseData = await response.json();
      console.log(responseData);

      if (response.ok) {
        alert("Survey created successfully!");
        setTitle("");
        setDescription("");
        setSD("");
        setED("");
        setSelectedFile(null);
        const fileInput = document.getElementById('file-input') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        alert(`Error: ${responseData.message}`);
      }
    } catch (error) {
      console.error("Survey creation error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">Create Survey with Image</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full"
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea textarea-bordered w-full"
            rows={3}
            required
          />
          <div className="space-y-2">
            <label className="text-sm font-medium">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setSD(e.target.value)}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setED(e.target.value)}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Upload Image (Optional)</label>
            <input
              type="file"
              id="file-input"
              onChange={handleFileChange}
              className="file-input file-input-bordered w-full"
              accept="image/png,image/jpg,image/jpeg"
            />
            {selectedFile && (
              <p className="text-sm text-gray-600">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>
          <button
            type="submit"
            className={`btn btn-primary w-full ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Creating Survey...' : 'Create Survey'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ImageUpload;
