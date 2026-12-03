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
    <div className="min-h-screen bg-gradient-to-br from-[#E0F2FE]/55 via-white to-emerald-50/40 flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0B3D2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Website
        </Link>
      </div>

      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3D2E] text-[#F59E0B]">
            <Sun className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#0F172A]">
              SuryaGrid Admin &amp; Sales CRM
            </h1>
            <p className="text-xs font-semibold text-slate-500">
              Simulated Frontend Authentication • Demo Mode
            </p>
          </div>
        </div>

        {/* Role Selector */}
        <div className="mt-6">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Select Demo Role
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            {(['Admin', 'Sales'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSwitch(r)}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition-all ${
                  role === r
                    ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                {r} Portal
              </button>
            ))}
          </div>
        </div>

        {/* Displayed Demo Credentials */}
        <div className="mt-4 rounded-2xl border border-[#E0F2FE] bg-[#E0F2FE]/55 p-3.5 text-xs text-[#0B3D2E]">
          <p className="font-bold flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[#F59E0B]" />
            Demo Credentials (Frontend Only)
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 text-[11px] text-slate-700">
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
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@suryagrid.in"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm font-medium outline-none focus:border-[#0B3D2E]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 pl-10 pr-10 py-2.5 text-sm font-medium outline-none focus:border-[#0B3D2E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#14533F]"
          >
            <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
            Sign In as {role}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
