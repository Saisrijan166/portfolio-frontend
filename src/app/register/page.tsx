"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { apiClient } from "@/lib/apiClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AuthLayout from "@/components/system/AuthLayout";
import { Eye, EyeOff, UserPlus, Mail, Lock, User } from "lucide-react";

export default function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const setAuth = useAuthStore((state) => state.setAuth);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
      
        try {
          const res = await apiClient.post("/api/auth/register", {
            username,
            email,
            password,
          });
      
          setAuth(
            { id: res.data.userId, username: res.data.username },
            res.data.accessToken,
            res.data.refreshToken
          );
      
          router.push(`/dashboard/${res.data.username}`);
        } catch (err: any) {
          if (err.response?.data?.username) {
            setError(err.response.data.username);
          } else if (err.response?.data?.email) {
            setError(err.response.data.email);
          } else {
            setError(err.response?.data?.error || "Registration failed");
          }
        } finally {
          setLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div
                className="
                    flex flex-col items-center gap-6
                    bg-white/5 backdrop-blur-2xl
                    border border-white/10
                    px-10 py-10 w-[380px]
                    rounded-3xl shadow-2xl
                "
            >
                {/* Header */}
                <div className="flex flex-col items-center gap-2">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                        <UserPlus size={40} className="text-white/60" />
                    </div>
                    <h1 className="text-2xl font-semibold mt-2">Create Account</h1>
                    <p className="text-sm opacity-50 text-center">Join the multi-tenant OS platform</p>
                </div>

                {error && (
                    <div className="w-full py-2 px-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-500 text-center animate-shake">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                    {/* Username Field */}
                    <div className="relative w-full group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity">
                            <User size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="
                                w-full pl-10 pr-3
                                bg-white/10 border border-white/20
                                py-2.5 rounded-xl outline-none
                                focus:border-white/40 transition-all
                                placeholder:text-white/20 text-sm
                            "
                        />
                    </div>

                    {/* Email Field */}
                    <div className="relative w-full group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity">
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="
                                w-full pl-10 pr-3
                                bg-white/10 border border-white/20
                                py-2.5 rounded-xl outline-none
                                focus:border-white/40 transition-all
                                placeholder:text-white/20 text-sm
                            "
                        />
                    </div>

                    {/* Password Field */}
                    <div className="relative w-full group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity">
                            <Lock size={18} />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="
                                w-full pl-10 pr-12
                                bg-white/10 border border-white/20
                                py-2.5 rounded-xl outline-none
                                focus:border-white/40 transition-all
                                placeholder:text-white/20 text-sm
                            "
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100 transition-opacity"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        disabled={loading}
                        className="
                            mt-4 w-full py-2.5 rounded-xl
                            bg-white text-black font-semibold
                            hover:bg-gray-200 transition-colors
                            disabled:opacity-50
                        "
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </motion.button>
                </form>

                <div className="w-full flex flex-col items-center gap-4 border-t border-white/10 pt-6">
                    <p className="text-xs opacity-50">
                        Already have an account?
                    </p>
                    <button
                        onClick={() => router.push("/login")}
                        className="
                            w-full py-2.5 rounded-xl
                            border border-white/10 bg-white/5
                            hover:bg-white/10 transition-colors text-sm
                        "
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        </AuthLayout>
    );
}
