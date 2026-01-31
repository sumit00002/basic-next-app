"use client";

import { useState, useRef } from "react";
import { Camera, Upload, X, Loader2, Trash2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

interface AvatarUploadProps {
  currentAvatar: string | null;
  userName: string;
  onUploadSuccess: (avatarUrl: string) => void;
}

export default function AvatarUpload({
  currentAvatar,
  userName,
  onUploadSuccess,
}: AvatarUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file type. Only JPEG, PNG, and WebP are allowed.");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    const loadingToast = toast.loading("Uploading avatar...");

    try {
      const formData = new FormData();
      formData.append("avatar", selectedFile);

      const response = await axios.post("/api/users/upload-avatar", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.dismiss(loadingToast);
      toast.success("Avatar uploaded successfully!");

      // Use avatarUrl from the API response (fixed bug)
      onUploadSuccess(response.data.avatarUrl);
      
      // Reset states
      setPreview(null);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      console.error("Upload error:", error);
      toast.dismiss(loadingToast);
      toast.error(
        error.response?.data?.error || "Failed to upload avatar"
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentAvatar) return;

    setDeleting(true);
    const loadingToast = toast.loading("Deleting avatar...");

    try {
      await axios.delete("/api/users/upload-avatar");

      toast.dismiss(loadingToast);
      toast.success("Avatar deleted successfully!");

      // Clear avatar
      onUploadSuccess("");
    } catch (error: any) {
      console.error("Delete error:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to delete avatar");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancel = () => {
    setPreview(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getInitials = () => {
    if (!userName || userName.trim().length === 0) return "?";
    return userName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
          <Camera className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h2 className="text-lg font-medium text-white">Profile Picture</h2>
          <p className="text-sm text-neutral-500">
            Upload a new avatar for your account
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Avatar Preview */}
        <div className="relative">
          {preview || currentAvatar ? (
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-neutral-800 shadow-lg">
              <img
                src={preview || currentAvatar || ""}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
              {preview && (
                <button
                  onClick={handleCancel}
                  disabled={uploading}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition shadow-lg disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="w-32 h-32 rounded-full bg-linear-to-br from-neutral-700 to-neutral-800 border-4 border-neutral-800 flex items-center justify-center text-white text-3xl font-medium shadow-lg">
              {getInitials()}
            </div>
          )}
        </div>

        {/* Upload Controls */}
        <div className="flex-1 space-y-4">
          <p className="text-sm text-neutral-500">
            JPG, PNG or WebP. Max size 5MB.
          </p>

          {!preview ? (
            <div className="flex gap-3 flex-wrap">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/jpg,image/webp"
                onChange={handleFileSelect}
                className="hidden"
                id="avatar-upload"
                disabled={uploading || deleting}
              />
              <label
                htmlFor="avatar-upload"
                className={`inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-black rounded-xl font-medium transition-all ${
                  uploading || deleting
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                <Camera className="w-4 h-4" />
                {currentAvatar ? "Change Photo" : "Upload Photo"}
              </label>

              {currentAvatar && (
                <button
                  onClick={handleDelete}
                  disabled={uploading || deleting}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deleting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Remove Photo
                    </>
                  )}
                </button>
              )}
            </div>
          ) : (
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Save Photo
                  </>
                )}
              </button>
              <button
                onClick={handleCancel}
                disabled={uploading}
                className="flex items-center gap-2 px-6 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white rounded-xl font-medium transition-all disabled:opacity-50"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Current Avatar Info */}
      {currentAvatar && !preview && (
        <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
          <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">
            Current Avatar URL
          </p>
          <p className="text-sm text-neutral-400 break-all font-mono">
            {currentAvatar}
          </p>
        </div>
      )}
    </div>
  );
}