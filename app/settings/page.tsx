"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Lock,
  ArrowLeft,
  Save,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  Shield,
  Calendar,
  Sparkles,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import AvatarUpload from "../components/AvatarUpload";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = async () => {
    try {
      const response = await axios.get("/api/users/me");
      setUser(response.data.user);
      setFormData({
        name: response.data.user.name,
        email: response.data.user.email,
      });
    } catch (error: any) {
      console.error("Error:", error);
      if (error.response?.status === 401) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const loadingToast = toast.loading("Updating profile...");

    try {
      const response = await axios.put("/api/users/update", {
        name: formData.name,
        email: formData.email,
      });

      toast.dismiss(loadingToast);
      toast.success("Profile updated successfully!");
      setUser(response.data.user);
      
      // Update formData with the new values to keep form in sync
      setFormData({
        name: response.data.user.name,
        email: response.data.user.email,
      });
    } catch (error: any) {
      console.error("Update error:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setSaving(true);
    const loadingToast = toast.loading("Updating password...");

    try {
      await axios.put("/api/users/update", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      toast.dismiss(loadingToast);
      toast.success("Password updated successfully!");
      
      // Clear password fields after successful update
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      console.error("Password update error:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          * {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `}</style>
        <div className="text-center space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-neutral-800"></div>
            <div className="absolute inset-0 rounded-full border-2 border-t-white animate-spin"></div>
          </div>
          <p className="text-neutral-400 font-light tracking-wide">
            Loading Settings
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 py-8 px-4">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.4s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation */}
        <div className="flex items-center justify-between animate-slideDown">
          <button
            onClick={() => router.push("/dashboard")}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white rounded-lg transition-all flex items-center gap-2 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </button>
        </div>

        {/* Header */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 animate-fadeIn">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-3xl font-light text-white">Settings</h1>
              <p className="text-neutral-400 text-sm">
                Manage your account settings and preferences
              </p>
            </div>
          </div>
        </div>

        {/* Avatar Upload Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 animate-scaleIn">
          <AvatarUpload
            currentAvatar={user?.avatar || null}
            userName={user?.name || "User"}
            onUploadSuccess={(avatarUrl: string) => {
              setUser({ ...user, avatar: avatarUrl });
              toast.success("Avatar updated successfully!");
            }}
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Settings */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 animate-scaleIn">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-medium text-white">
                  Profile Information
                </h2>
                <p className="text-sm text-neutral-500">
                  Update your personal details
                </p>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-5">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-neutral-500" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-4 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none transition placeholder:text-neutral-500"
                    placeholder="John Doe"
                    required
                    disabled={saving}
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-neutral-500" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-4 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none transition placeholder:text-neutral-500"
                    placeholder="you@example.com"
                    required
                    disabled={saving}
                  />
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className="w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-900 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Password Settings */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 animate-scaleIn">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h2 className="text-lg font-medium text-white">
                  Change Password
                </h2>
                <p className="text-sm text-neutral-500">Update your password</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-5">
              {/* Current Password */}
              <div>
                <label
                  htmlFor="currentPassword"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Current Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-500" />
                  </div>
                  <input
                    id="currentPassword"
                    name="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className="block w-full pl-11 pr-12 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none transition placeholder:text-neutral-500"
                    placeholder="••••••••"
                    required
                    disabled={saving}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:opacity-70 transition"
                    disabled={saving}
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-4 w-4 text-neutral-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-neutral-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-500" />
                  </div>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="block w-full pl-11 pr-12 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none transition placeholder:text-neutral-500"
                    placeholder="••••••••"
                    required
                    disabled={saving}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:opacity-70 transition"
                    disabled={saving}
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4 text-neutral-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-neutral-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-500" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="block w-full pl-11 pr-12 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none transition placeholder:text-neutral-500"
                    placeholder="••••••••"
                    required
                    disabled={saving}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:opacity-70 transition"
                    disabled={saving}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-neutral-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-neutral-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Update Password Button */}
              <button
                type="submit"
                disabled={saving}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-neutral-900 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Update Password
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Account Info */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 animate-fadeIn">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-lg font-medium text-white">Account Details</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
              <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">User ID</p>
              <p className="font-mono text-xs text-neutral-300 break-all">
                {user?.id}
              </p>
            </div>
            <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
              <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">Member Since</p>
              <p className="font-medium text-white text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-neutral-500" />
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "N/A"}
              </p>
            </div>
            <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
              <p className="text-xs text-neutral-500 mb-2 uppercase tracking-wider">Email Verified</p>
              <span
                className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                  user?.isVerified
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                    : "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                }`}
              >
                {user?.isVerified ? "Verified" : "Not Verified"}
              </span>
            </div>
            <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
              <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">Account Type</p>
              <span className="font-medium text-white text-sm">
                {user?.isAdmin ? "Admin" : "Free User"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}