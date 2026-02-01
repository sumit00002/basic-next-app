"use client";

import { Trash2, Shield, CheckCircle } from 'lucide-react';

interface UserTableProps {
  users: any[];
  onDelete: (userId: string, userName: string) => void;
  onMakeAdmin: (userId: string, currentAdmin: boolean, userName: string) => void;
  onVerify: (userId: string, userName: string) => void;
}

export default function UserTable({ users, onDelete, onMakeAdmin, onVerify }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-800">
            <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">User</th>
            <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Status</th>
            <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Role</th>
            <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Joined</th>
            <th className="text-right py-4 px-6 text-sm font-medium text-neutral-400">Actions</th>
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
                      {user.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-white font-medium text-sm truncate">{user.name}</p>
                    <p className="text-neutral-500 text-xs truncate">{user.email}</p>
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
                  <span className="text-neutral-500 text-xs">User</span>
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
                      onClick={() => onVerify(user._id, user.name)}
                      className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/20 transition-all"
                      title="Verify Email"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => onMakeAdmin(user._id, user.isAdmin, user.name)}
                    className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all"
                    title={user.isAdmin ? 'Remove Admin' : 'Make Admin'}
                  >
                    <Shield className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(user._id, user.name)}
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
  );
}