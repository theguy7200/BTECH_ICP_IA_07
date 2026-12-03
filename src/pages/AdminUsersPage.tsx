import React, { useState } from 'react';
import { Edit3, Mail, MapPin, Phone, Plus, ShieldCheck, UserCheck, UserX, X } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getAdminUsers, saveAdminUsers } from '../store/adminStore';
import type { AdminUser, UserRole } from '../types/solar';

export function AdminUsersPage() {
  const { showToast } = useToast();
  const [users, setUsers] = useState<AdminUser[]>(() => getAdminUsers());

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('Sales');
  const [city, setCity] = useState('Mathura');
  const [error, setError] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setEmail('');
    setPhone('');
    setRole('Sales');
    setCity('Mathura');
    setError('');
    setFormOpen(true);
  };

  const openEdit = (u: AdminUser) => {
    setEditingId(u.id);
    setName(u.name);
    setEmail(u.email);
    setPhone(u.phone);
    setRole(u.role);
    setCity(u.city);
    setError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes('@') || !phone.trim()) {
      setError('Name, valid email, and phone are required.');
      return;
    }

    let next: AdminUser[];
    if (editingId) {
      next = users.map((u) =>
        u.id === editingId
          ? {
              ...u,
              name: name.trim(),
              email: email.trim(),
              phone: phone.trim(),
              role,
              city: city.trim(),
            }
          : u
      );
      showToast({ type: 'success', title: 'User details updated' });
    } else {
      const newUser: AdminUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role,
        city: city.trim(),
        active: true,
        joinedAt: new Date().toISOString().split('T')[0],
      };
      next = [newUser, ...users];
      showToast({
        type: 'success',
        title: `Added ${newUser.name}`,
        description: `${newUser.role} account active in demo directory.`,
      });
    }

    setUsers(next);
    saveAdminUsers(next);
    setFormOpen(false);
  };

  const toggleActive = (id: string) => {
    const next = users.map((u) => (u.id === id ? { ...u, active: !u.active } : u));
    setUsers(next);
    saveAdminUsers(next);
    const target = next.find((u) => u.id === id);
    showToast({
      type: 'info',
      title: `${target?.name} ${target?.active ? 'activated' : 'deactivated'}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Team &amp; Role Management</h1>
          <p className="text-xs text-slate-500">
            Frontend-only demo team directory for Admin &amp; Sales pipeline assignment.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
        >
          <Plus className="h-4 w-4 text-[#F59E0B]" />
          Add Salesperson / Admin
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <div
            key={u.id}
            className={`rounded-2xl border bg-white p-5 shadow-xs transition-opacity ${
              u.active ? 'border-slate-200' : 'border-slate-200 opacity-65'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      u.role === 'Admin'
                        ? 'bg-[#0B3D2E] text-white'
                        : 'bg-[#E0F2FE] text-[#0B3D2E]'
                    }`}
                  >
                    {u.role}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      u.active
                        ? 'bg-emerald-100 text-[#16A34A]'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {u.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-extrabold text-[#0F172A]">{u.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => openEdit(u)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#0B3D2E]"
                title="Edit user"
              >
                <Edit3 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-slate-600">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {u.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                {u.phone}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                Territory: {u.city}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="text-[11px] text-slate-400">Joined {u.joinedAt}</span>
              <button
                type="button"
                onClick={() => toggleActive(u.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-bold ${
                  u.active
                    ? 'text-red-600 hover:bg-red-50'
                    : 'text-[#16A34A] hover:bg-emerald-50'
                }`}
              >
                {u.active ? (
                  <>
                    <UserX className="h-3.5 w-3.5" /> Deactivate
                  </>
                ) : (
                  <>
                    <UserCheck className="h-3.5 w-3.5" /> Activate
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0B3D2E]" />
                {editingId ? 'Edit Team Member' : 'Add Team Member'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-600">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Mobile *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold"
                  >
                    <option value="Sales">Sales</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Territory City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              {error && <p className="font-semibold text-red-600">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B3D2E] py-3 font-bold text-white hover:bg-[#14533F]"
              >
                Save Team Member
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
