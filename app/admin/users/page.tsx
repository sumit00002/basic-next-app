"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Shield,
  CheckCircle,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import AdminNav from "@/app/components/admin/AdminNav";

export default function UserManagement() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [page, search, filter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/users/admin/all", {
        params: { page, search, filter, limit: 10 },
      });
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (error: any) {
      console.error("Error:", error);
      if (error.response?.status === 403) {
        toast.error("Admin access required");
        router.push("/dashboard");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId: string, userName: string) => {
    if (!confirm(`Are you sure you want to delete ${userName}?`)) return;

    const loadingToast = toast.loading("Deleting user...");
    try {
      await axios.delete("/api/users/admin/delete", { data: { userId } });
      toast.dismiss(loadingToast);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (error: any) {
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to delete user");
    }
  };

  const handleMakeAdmin = async (
    userId: string,
    currentAdmin: boolean,
    userName: string,
  ) => {
    const action = currentAdmin ? "remove admin privileges from" : "make admin";
    if (!confirm(`Are you sure you want to ${action} ${userName}?`)) return;

    const loadingToast = toast.loading("Updating...");
    try {
      await axios.post("/api/users/admin/make-admin", {
        userId,
        makeAdmin: !currentAdmin,
      });
      toast.dismiss(loadingToast);
      toast.success(currentAdmin ? "Admin removed" : "User promoted to admin");
      fetchUsers();
    } catch (error: any) {
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to update");
    }
  };

  const handleVerify = async (userId: string, userName: string) => {
    if (!confirm(`Verify email for ${userName}?`)) return;

    const loadingToast = toast.loading("Verifying...");
    try {
      await axios.post("/api/users/admin/verify", { userId });
      toast.dismiss(loadingToast);
      toast.success("User verified successfully");
      fetchUsers();
    } catch (error: any) {
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.error || "Failed to verify");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-lg sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-medium text-white mb-1">
                User Management
              </h1>
              <p className="text-neutral-400 text-sm">
                Manage all registered users
              </p>
            </div>
          </div>
          <AdminNav />
          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name or email..."
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2.5 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            >
              <option value="all">All Users</option>
              <option value="verified">Verified</option>
              <option value="unverified">Unverified</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* User Table */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-neutral-400 mt-4">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
              <p className="text-neutral-400">No users found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-800">
                      <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">
                        User
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">
                        Status
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">
                        Role
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">
                        Joined
                      </th>
                      <th className="text-right py-4 px-6 text-sm font-medium text-neutral-400">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="border-b border-neutral-800 hover:bg-neutral-800/50 transition-all"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {user.avatar ? (
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                                {user.name
                                  ?.split(" ")
                                  .map((n: string) => n[0])
                                  .join("")
                                  .toUpperCase()
                                  .slice(0, 2)}
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-white font-medium text-sm truncate">
                                {user.name}
                              </p>
                              <p className="text-neutral-500 text-xs truncate">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          {user.isVerified ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg font-medium">
                              <CheckCircle className="w-3 h-3" />
                              Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs rounded-lg font-medium">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          {user.isAdmin ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs rounded-lg font-medium">
                              <Shield className="w-3 h-3" />
                              Admin
                            </span>
                          ) : (
                            <span className="text-neutral-500 text-xs">
                              User
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-neutral-400 text-xs">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-end gap-2">
                            {!user.isVerified && (
                              <button
                                onClick={() =>
                                  handleVerify(user._id, user.name)
                                }
                                className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/20 transition-all"
                                title="Verify Email"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() =>
                                handleMakeAdmin(
                                  user._id,
                                  user.isAdmin,
                                  user.name,
                                )
                              }
                              className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all"
                              title={
                                user.isAdmin ? "Remove Admin" : "Make Admin"
                              }
                            >
                              <Shield className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(user._id, user.name)}
                              className="p-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/20 transition-all"
                              title="Delete User"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {pagination && pagination.pages > 1 && (
                <div className="border-t border-neutral-800 p-4 flex items-center justify-between">
                  <p className="text-neutral-400 text-sm">
                    Page {pagination.page} of {pagination.pages} (
                    {pagination.total} users)
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                      className="p-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page === pagination.pages}
                      className="p-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
