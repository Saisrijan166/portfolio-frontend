"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Search, ShieldAlert, Mail, Lock, CheckCircle, 
  XCircle, Download, ChevronLeft, ChevronRight,
  Shield, Calendar, AlertTriangle, UserCheck, 
  UserX, ArrowUp, ArrowDown, Eye, EyeOff
} from "lucide-react";
import { 
  superAdminApi, SuperAdminUser, SuperAdminStats 
} from "@/lib/api";
import { getApiErrorMessage } from "@/lib/api";
import GlobalLoader from "@/components/system/GlobalLoader";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";

export default function SuperAdminUsersApp() {
  const [loading, setLoading] = useState(true);
  const [isSuperAdmin, setIsSuperAdmin] = useState<boolean | null>(null);
  const [users, setUsers] = useState<SuperAdminUser[]>([]);
  const [stats, setStats] = useState<SuperAdminStats | null>(null);
  const [error, setError] = useState("");
  
  // Pagination & Filtering
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [emailVerifiedFilter, setEmailVerifiedFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  
  // Selection
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  
  // Modals
  const [bulkEmailOpen, setBulkEmailOpen] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [isHtmlEmail, setIsHtmlEmail] = useState(false);
  const [emailSending, setEmailSending] = useState(false);

  // PIN gate
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState("");
  const [pinLoading, setPinLoading] = useState(false);

  const confirm = useConfirmationDialogStore(s => s.confirm);
  const mounted = React.useRef(false);

  // No auto-verify on mount; user must enter PIN first

  useEffect(() => {
    if (isSuperAdmin) {
      fetchUsers();
    }
  }, [page, pageSize, statusFilter, roleFilter, emailVerifiedFilter, sortBy, sortDir, isSuperAdmin]);
  
  // Debounced search
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (isSuperAdmin) {
      const timeout = setTimeout(() => {
        if (page !== 0) setPage(0);
        else fetchUsers();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [search]);

  const checkAccess = async () => {
    if (!pin.trim()) {
      setPinError("Please enter the superadmin PIN");
      return;
    }
    try {
      setPinLoading(true);
      setPinError("");
      const res = await superAdminApi.verify(pin.trim());
      setIsSuperAdmin(res.superadmin);
    } catch (err: any) {
      setIsSuperAdmin(false);
      const msg = getApiErrorMessage(err, "Verification failed");
      setPinError(msg);
    } finally {
      setPinLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      let emailVerifiedBool: boolean | undefined = undefined;
      if (emailVerifiedFilter === "true") emailVerifiedBool = true;
      if (emailVerifiedFilter === "false") emailVerifiedBool = false;

      const res = await superAdminApi.listUsers({
        page,
        size: pageSize,
        search,
        status: statusFilter,
        role: roleFilter,
        emailVerified: emailVerifiedBool,
        sortBy,
        sortDir
      });
      setUsers(res.users);
      setTotalPages(res.totalPages);
      setTotalElements(res.totalElements);
      setStats(res.stats);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to fetch users"));
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === users.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(users.map(u => u.id));
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortDir("asc");
    }
  };

  const handleBulkAction = async (action: "SUSPEND" | "ACTIVATE") => {
    if (!selectedIds.length) return;
    
    confirm({
      title: `Confirm ${action}`,
      message: `Are you sure you want to ${action.toLowerCase()} ${selectedIds.length} selected users?`,
      confirmText: action,
      variant: action === "SUSPEND" ? "danger" : "default",
      onConfirm: async () => {
        try {
          setLoading(true);
          await superAdminApi.bulkAction({ userIds: selectedIds, action });
          setSelectedIds([]);
          fetchUsers();
        } catch (err) {
          setError(getApiErrorMessage(err, "Action failed"));
          setLoading(false);
        }
      }
    });
  };
  
  const handleBulkEmail = async () => {
    if (!emailSubject || !emailBody) {
      setError("Subject and body are required");
      return;
    }
    
    try {
      setEmailSending(true);
      let finalBody = emailBody;
      if (!isHtmlEmail) {
        finalBody = emailBody.replace(/\n/g, "<br/>");
      }
      
      const res = await superAdminApi.bulkEmail({
        userIds: selectedIds,
        subject: emailSubject,
        body: finalBody
      });
      setBulkEmailOpen(false);
      setEmailSubject("");
      setEmailBody("");
      setSelectedIds([]);
      alert(`Email Sent Successfully!\n\nSent: ${res.sent}\nSkipped: ${res.skipped}\nNo Email: ${res.noEmail}`);
    } catch (err) {
      setError(getApiErrorMessage(err, "Email failed"));
    } finally {
      setEmailSending(false);
    }
  };

  const exportCsv = async () => {
    try {
      const response = await superAdminApi.exportCsv();
      const url = window.URL.createObjectURL(new Blob([response.data as BlobPart]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "users_export.csv");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } catch (err) {
      setError("Failed to export CSV");
    }
  };

  // PIN gate: show PIN entry screen if not yet verified
  if (isSuperAdmin === null || isSuperAdmin === false) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-[var(--os-bg)] text-[var(--os-text)] p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm flex flex-col items-center gap-5"
        >
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <Shield className="w-8 h-8 text-indigo-400" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold mb-1">SuperAdmin Verification</h2>
            <p className="text-sm text-[var(--os-text)]/50">Enter your superadmin PIN to continue</p>
          </div>

          {pinError && (
            <div className="w-full rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-center text-sm text-red-400">
              {pinError}
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); checkAccess(); }}
            className="w-full flex flex-col gap-3"
          >
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--os-text)]/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPin ? "text" : "password"}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Superadmin PIN"
                autoFocus
                className="w-full rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/50 py-2.5 pl-10 pr-10 text-sm outline-none focus:border-indigo-500 transition placeholder:text-[var(--os-text)]/25"
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--os-text)]/40 hover:text-[var(--os-text)]/70 transition cursor-pointer"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={pinLoading}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 text-sm font-medium transition disabled:opacity-50"
            >
              {pinLoading ? "Verifying..." : "Verify & Access"}
            </motion.button>
          </form>

          <p className="text-xs text-[var(--os-text)]/30 text-center">
            This area requires two-factor verification.
          </p>
        </motion.div>
      </div>
    );
  }

  const SortIcon = ({ field }: { field: string }) => {
    if (sortBy !== field) return null;
    return sortDir === "asc" ? <ArrowUp className="w-3 h-3 ml-1" /> : <ArrowDown className="w-3 h-3 ml-1" />;
  };

  const hasSelection = selectedIds.length > 0;

  return (
    <div className="h-full w-full no-scrollbar flex flex-col bg-[var(--os-bg)] text-[var(--os-text)] overflow-y-auto md:overflow-hidden">
      {/* Header & Stats */}
      <div className="p-4 border-b border-[var(--os-border)] shrink-0 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">SuperAdmin Dashboard</h1>
              <p className="text-xs text-[var(--os-text)]/60 hidden sm:block">Manage all users across the platform</p>
            </div>
          </div>
          
          <button 
            onClick={exportCsv}
            className="px-3 py-1.5 flex items-center justify-center gap-2 text-sm bg-[var(--os-hover)] rounded-md hover:bg-[var(--os-hover)]/80 transition whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Stats Scrollable Container */}
        {stats && (
          <div className="flex gap-3 overflow-x-auto pb-2 -mb-2 snap-x">
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<Users />} label="Total" value={stats.totalUsers} />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<UserCheck />} label="Active" value={stats.activeUsers} color="text-green-500" />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<UserX />} label="Suspended" value={stats.suspendedUsers} color="text-red-500" />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<CheckCircle />} label="Email Verified" value={stats.verifiedEmailUsers} color="text-blue-500" />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<AlertTriangle />} label="Unverified" value={stats.unverifiedEmailUsers} color="text-orange-500" />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<Calendar />} label="New (7d)" value={stats.usersCreatedLast7Days} color="text-emerald-500" />
              <StatCard className="min-w-[140px] flex-1 snap-start" icon={<Calendar />} label="New (6m)" value={stats.usersCreatedLast30Days} color="text-indigo-500" />
            </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="px-4 py-3 border-b border-[var(--os-border)] shrink-0 bg-[var(--os-bg)]/50 overflow-x-auto">
        <div className="flex items-center justify-between gap-6 min-w-max pb-1">
          {/* Left: Filters */}
          <div className="flex items-center gap-3">
            <div className="relative w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--os-text)]/50" />
              <input 
                type="text" 
                placeholder="Search username, email, ID..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-md text-sm focus:outline-none focus:border-indigo-500 transition"
              />
            </div>
            
            <select 
              value={statusFilter} 
              onChange={e => { setStatusFilter(e.target.value); setPage(0); }}
              className={`px-3 py-1.5 bg-[var(--os-bg)] border rounded-md text-sm outline-none transition cursor-pointer shrink-0 ${
                statusFilter ? "border-indigo-500 text-indigo-500" : "border-[var(--os-border)]"
              }`}
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
            </select>

            <select 
              value={roleFilter} 
              onChange={e => { setRoleFilter(e.target.value); setPage(0); }}
              className={`px-3 py-1.5 bg-[var(--os-bg)] border rounded-md text-sm outline-none transition cursor-pointer shrink-0 ${
                roleFilter ? "border-indigo-500 text-indigo-500" : "border-[var(--os-border)]"
              }`}
            >
              <option value="">All Roles</option>
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>

            <select 
              value={emailVerifiedFilter} 
              onChange={e => { setEmailVerifiedFilter(e.target.value); setPage(0); }}
              className={`px-3 py-1.5 bg-[var(--os-bg)] border rounded-md text-sm outline-none transition cursor-pointer shrink-0 ${
                emailVerifiedFilter !== "" ? "border-indigo-500 text-indigo-500" : "border-[var(--os-border)]"
              }`}
            >
              <option value="">All Email Status</option>
              <option value="true">Verified</option>
              <option value="false">Unverified</option>
            </select>

            {(search || statusFilter || roleFilter || emailVerifiedFilter) && (
              <button 
                onClick={() => {
                  setSearch("");
                  setStatusFilter("");
                  setRoleFilter("");
                  setEmailVerifiedFilter("");
                  setPage(0);
                }}
                className="px-3 py-1.5 text-sm bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-md transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <XCircle className="w-4 h-4" /> Clear Filters
              </button>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-sm font-medium text-[var(--os-text)]/70 px-2 bg-[var(--os-hover)] rounded-md py-1 whitespace-nowrap">
              {selectedIds.length} selected
            </span>
            <button 
              disabled={!hasSelection}
              onClick={() => setBulkEmailOpen(true)}
              className={`px-3 py-1.5 text-sm rounded-md transition flex items-center gap-1.5 whitespace-nowrap ${
                hasSelection 
                  ? "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 cursor-pointer" 
                  : "bg-gray-500/5 text-gray-500/50 cursor-not-allowed"
              }`}
            >
              <Mail className="w-4 h-4" /> Email
            </button>
            <button 
              disabled={!hasSelection}
              onClick={() => handleBulkAction("SUSPEND")}
              className={`px-3 py-1.5 text-sm rounded-md transition whitespace-nowrap ${
                hasSelection
                  ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 cursor-pointer"
                  : "bg-gray-500/5 text-gray-500/50 cursor-not-allowed"
              }`}
            >
              Suspend
            </button>
            <button 
              disabled={!hasSelection}
              onClick={() => handleBulkAction("ACTIVATE")}
              className={`px-3 py-1.5 text-sm rounded-md transition whitespace-nowrap ${
                hasSelection
                  ? "bg-green-500/10 text-green-500 hover:bg-green-500/20 cursor-pointer"
                  : "bg-gray-500/5 text-gray-500/50 cursor-not-allowed"
              }`}
            >
              Activate
            </button>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="m-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-md text-sm flex justify-between items-center shrink-0">
          {error}
          <button onClick={() => setError("")} className="cursor-pointer"><XCircle className="w-4 h-4" /></button>
        </div>
      )}

      {/* Table */}
      <div className="md:flex-1 shrink-0 md:shrink md:overflow-auto p-4 relative min-h-0">
        {loading && !users.length ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--os-bg)]/50 backdrop-blur-sm z-10">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
          </div>
        ) : (
          <div className="border border-[var(--os-border)] rounded-lg overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap min-w-[1000px]">
              <thead className="bg-[var(--os-hover)]/50 text-[var(--os-text)]/70 border-b border-[var(--os-border)]">
                <tr>
                  <th className="p-3 w-10 text-center">
                    <input 
                      type="checkbox" 
                      checked={selectedIds.length === users.length && users.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-[var(--os-border)] bg-[var(--os-bg)] cursor-pointer"
                    />
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'id' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("id")}>
                    <div className="flex items-center">ID <SortIcon field="id" /></div>
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'username' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("username")}>
                    <div className="flex items-center">Username <SortIcon field="username" /></div>
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'email' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("email")}>
                    <div className="flex items-center">Email <SortIcon field="email" /></div>
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'role' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("role")}>
                    <div className="flex items-center">Role <SortIcon field="role" /></div>
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'status' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("status")}>
                    <div className="flex items-center">Status <SortIcon field="status" /></div>
                  </th>
                  <th className="p-3">Security</th>
                  <th className="p-3">Template</th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'createdAt' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("createdAt")}>
                    <div className="flex items-center">Joined <SortIcon field="createdAt" /></div>
                  </th>
                  <th className={`p-3 cursor-pointer hover:bg-[var(--os-hover)] ${sortBy === 'updatedAt' ? 'bg-indigo-500/10 text-indigo-500' : ''}`} onClick={() => handleSort("updatedAt")}>
                    <div className="flex items-center">Updated <SortIcon field="updatedAt" /></div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--os-border)]">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-[var(--os-hover)]/30 transition group">
                    <td className="p-3 text-center">
                      <input 
                        type="checkbox"
                        checked={selectedIds.includes(u.id)}
                        onChange={() => toggleSelect(u.id)}
                        className="rounded border-[var(--os-border)] bg-[var(--os-bg)] cursor-pointer"
                      />
                    </td>
                    <td className="p-3 text-[var(--os-text)]/60">#{u.id}</td>
                    <td className="p-3 font-medium">{u.username}</td>
                    <td className="p-3 text-[var(--os-text)]/80">{u.email || "-"}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs border ${
                        u.role === "ROLE_ADMIN" ? "bg-purple-500/10 text-purple-400 border-purple-500/20" : 
                        "bg-[var(--os-border)] text-[var(--os-text)]/70 border-transparent"
                      }`}>
                        {u.role.replace("ROLE_", "")}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs flex items-center gap-1 w-max ${
                        u.status === "ACTIVE" ? "text-green-500 bg-green-500/10" : "text-red-500 bg-red-500/10"
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${u.status === "ACTIVE" ? "bg-green-500" : "bg-red-500"}`} />
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        {u.emailVerified ? <CheckCircle className="w-4 h-4 text-green-500" aria-label="Email Verified" /> : <XCircle className="w-4 h-4 text-[var(--os-text)]/30" aria-label="Email Not Verified" />}
                        {u.hasPassword ? <Lock className="w-4 h-4 text-indigo-400" aria-label="Has Password" /> : null}
                        <div className="text-xs text-[var(--os-text)]/50 uppercase">{u.authProviders.join(", ")}</div>
                      </div>
                    </td>
                    <td className="p-3 text-[var(--os-text)]/80">
                      {u.activeTemplate}
                    </td>
                    <td className="p-3 text-[var(--os-text)]/70">
                      {new Date(u.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3 text-[var(--os-text)]/70">
                      {new Date(u.updatedAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={10} className="p-8 text-center text-[var(--os-text)]/50">
                      No users found matching criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="p-3 mb-24 md:mb-0 border-t border-[var(--os-border)] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[var(--os-bg)]">
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
          <div className="text-sm text-[var(--os-text)]/60">
            Showing {users.length > 0 ? page * pageSize + 1 : 0} to {Math.min((page + 1) * pageSize, totalElements)} of {totalElements}
          </div>
          <select 
            value={pageSize}
            onChange={e => {
              setPageSize(Number(e.target.value));
              setPage(0);
            }}
            className="px-2 py-1 bg-[var(--os-bg)] border border-[var(--os-border)] rounded text-sm outline-none cursor-pointer"
          >
            <option value={15}>15 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button 
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
            className="p-1 rounded hover:bg-[var(--os-hover)] disabled:opacity-50 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm px-2">Page {page + 1} of {Math.max(1, totalPages)}</span>
          <button 
            disabled={page >= totalPages - 1}
            onClick={() => setPage(p => p + 1)}
            className="p-1 rounded hover:bg-[var(--os-hover)] disabled:opacity-50 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bulk Email Modal */}
      <AnimatePresence>
        {bulkEmailOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-full"
            >
              <div className="p-4 border-b border-[var(--os-border)] flex justify-between items-center bg-[var(--os-hover)]/30">
                <h3 className="font-bold flex items-center gap-2">
                  <Mail className="w-5 h-5 text-blue-500" />
                  Bulk Email ({selectedIds.length} users)
                </h3>
                <button onClick={() => setBulkEmailOpen(false)} className="text-[var(--os-text)]/50 hover:text-[var(--os-text)] cursor-pointer">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 flex flex-col gap-4 overflow-y-auto">
                <div>
                  <label className="block text-sm mb-1 text-[var(--os-text)]/80">Subject</label>
                  <input 
                    type="text" 
                    value={emailSubject}
                    onChange={e => setEmailSubject(e.target.value)}
                    className="w-full p-2 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-md outline-none focus:border-blue-500"
                    placeholder="Important Platform Update"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-end mb-1">
                    <label className="block text-sm text-[var(--os-text)]/80">Message Content</label>
                    <label className="flex items-center gap-2 text-xs text-[var(--os-text)]/70 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={isHtmlEmail} 
                        onChange={e => setIsHtmlEmail(e.target.checked)} 
                        className="rounded border-[var(--os-border)] cursor-pointer"
                      />
                      Enable HTML
                    </label>
                  </div>
                  <textarea 
                    rows={6}
                    value={emailBody}
                    onChange={e => setEmailBody(e.target.value)}
                    className="w-full p-2 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-md outline-none focus:border-blue-500 resize-none font-mono text-sm"
                    placeholder={isHtmlEmail ? "<b>Hello</b>,<br/>Content here..." : "Hello,\n\nContent here..."}
                  />
                  <p className="text-xs text-[var(--os-text)]/50 mt-1">
                    Greeting (Hi [Username],) will be added automatically.
                  </p>
                </div>
              </div>
              <div className="p-4 border-t border-[var(--os-border)] flex justify-end gap-2 bg-[var(--os-hover)]/30">
                <button 
                  onClick={() => setBulkEmailOpen(false)}
                  className="px-4 py-2 text-sm rounded-md hover:bg-[var(--os-border)] transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleBulkEmail}
                  disabled={emailSending || !emailSubject || !emailBody}
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {emailSending ? <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : <Mail className="w-4 h-4" />}
                  {emailSending ? "Sending..." : "Send"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ label, value, icon, color = "text-[var(--os-text)]", className = "" }: { label: string, value: number, icon: React.ReactNode, color?: string, className?: string }) {
  return (
    <div className={`p-1.5 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-lg shadow-sm flex flex-col justify-center items-center text-center relative overflow-hidden ${className}`}>
      <div className="absolute right-3 opacity-10 scale-[2]">
        {icon}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-[var(--os-text)]/60 mb-1 z-10 font-semibold">{label}</div>
      <div className={`text-xl md:text-2xl font-bold z-10 ${color}`}>{value}</div>
    </div>
  );
}
