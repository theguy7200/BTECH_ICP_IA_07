import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sun,
  UserCheck,
} from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getAdminSession, setAdminSession } from '../store/adminStore';
import type { UserRole } from '../types/solar';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [role, setRole] = useState<UserRole>('Admin');
  const [email, setEmail] = useState('admin@suryagrid.in');
  const [password, setPassword] = useState('solar2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (getAdminSession()) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'Admin') {
      setEmail('admin@suryagrid.in');
      setPassword('solar2026');
    } else {
      setEmail('sales@suryagrid.in');
      setPassword('sales2026');
    }
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    setAdminSession({
      email: email.trim(),
      name: role === 'Admin' ? 'Ananya Deshmukh' : 'Rohan Kulkarni',
      role,
      loggedInAt: new Date().toISOString(),
    });

    showToast({
      type: 'success',
      title: `Signed in as ${role}`,
      description: 'Welcome to the SuryaGrid Solar Lead Engine & CMS.',
    });
    navigate('/admin');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#EEE9FF] via-[#FFF9F4] to-[#FFE0D2]/60 flex flex-col items-center justify-center px-4 py-12">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#7657F6]/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#BFE8FF]/55 blur-3xl animate-float-delayed" />

      <div className="relative mb-6 w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold text-[#5336C9] shadow-xs backdrop-blur hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </Link>
      </div>

      <div className="relative w-full max-w-md rounded-[28px] border border-[#7657F6]/15 bg-white p-7 shadow-[0_28px_70px_-20px_rgba(83,54,201,0.25)] sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-white shadow-md">
            <Sun className="h-6 w-6 text-[#FFE0D2]" />
          </div>
          <div>
            <h1 className="font-display text-xl font-extrabold text-[#17152D]">
              SuryaGrid Admin &amp; CRM
            </h1>
            <p className="text-xs font-semibold text-[#77748A]">
              Simulated Frontend Authentication • Demo Mode
            </p>
          </div>
        </div>

        {/* Role Selector */}
        <div className="mt-6">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#77748A]">
            Select Demo Role
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            {(['Admin', 'Sales'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSwitch(r)}
                className={`btn-press flex items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-bold transition-all ${
                  role === r
                    ? 'border-[#7657F6] bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-md'
                    : 'border-[#7657F6]/15 bg-[#F7F4FF] text-[#17152D] hover:bg-[#EEE9FF]'
                }`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                {r} Portal
              </button>
            ))}
          </div>
        </div>

        {/* Displayed Demo Credentials */}
        <div className="mt-4 rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF] p-3.5 text-xs text-[#5336C9]">
          <p className="font-bold flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[#FF7D91]" />
            Demo Credentials (Frontend Only)
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 text-[11px] text-[#17152D]">
            <div>
              <span className="font-bold">Admin:</span> admin@suryagrid.in /{' '}
              <code className="font-mono">solar2026</code>
            </div>
            <div>
              <span className="font-bold">Sales:</span> sales@suryagrid.in /{' '}
              <code className="font-mono">sales2026</code>
            </div>
          </div>
        </div>

        <form onSubmit={handleLogin} noValidate className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@suryagrid.in"
                className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 pl-10 pr-4 py-2.5 text-sm font-medium outline-none focus:border-[#7657F6] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 pl-10 pr-10 py-2.5 text-sm font-medium outline-none focus:border-[#7657F6] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77748A] hover:text-[#17152D]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-[#FF7D91]">{error}</p>}

          <button
            type="submit"
            className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110"
          >
            <ShieldCheck className="h-4 w-4 text-[#FFE0D2]" />
            Sign In as {role}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
