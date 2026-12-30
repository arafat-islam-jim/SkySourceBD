"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Save, ShieldCheck, Download, Trash2 } from "lucide-react";
import { Card, LoadingTable, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatDateTime } from "@/lib/format";

interface SessionRow {
  id: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

interface LoginRow {
  id: string;
  email: string;
  success: boolean;
  ipAddress: string | null;
  reason: string | null;
  createdAt: string;
}

export default function SettingsPage() {
  const { toast, refreshAuth } = useAdmin();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState("");
  const [loginHistory, setLoginHistory] = useState<LoginRow[]>([]);
  const [twoFA, setTwoFA] = useState(false);
  const [totpSetup, setTotpSetup] = useState<{ secret: string; uri: string } | null>(null);
  const [totpCode, setTotpCode] = useState("");
  const [pwd, setPwd] = useState({ currentPassword: "", newPassword: "" });
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ settings: Record<string, string>; sessions: SessionRow[]; currentSessionId: string; loginHistory: LoginRow[]; twoFactorEnabled: boolean }>("/api/settings");
      setSettings(res.settings);
      setSessions(res.sessions);
      setCurrentSessionId(res.currentSessionId);
      setLoginHistory(res.loginHistory);
      setTwoFA(res.twoFactorEnabled);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const saveGroup = async (group: string, keys: string[]) => {
    const values: Record<string, string> = {};
    for (const k of keys) values[k] = settings[k] ?? "";
    await apiFetch("/api/settings", { method: "POST", body: JSON.stringify({ kind: "SETTINGS", group, values }) });
    toast(`Saved ${group} settings`);
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch("/api/settings", { method: "POST", body: JSON.stringify({ kind: "CHANGE_PASSWORD", ...pwd }) });
      setPwd({ currentPassword: "", newPassword: "" });
      toast("Password changed securely");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  if (loading) return <LoadingTable rows={6} cols={2} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Configuration"
        subtitle="General, payment, shipping, security (2FA & sessions), and database backup controls"
        actions={
          <a href="/api/settings?backup=1" className={btnSecondaryCls}>
            <Download className="h-4 w-4" /> Download DB Backup
          </a>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* General */}
        <Card className="p-5 space-y-3 text-xs">
          <h2 className="text-sm font-bold">General Settings</h2>
          <input placeholder="Website Name" value={settings.site_name ?? ""} onChange={(e) => setSettings({ ...settings, site_name: e.target.value })} className={inputCls} />
          <input placeholder="Contact Email" value={settings.contact_email ?? ""} onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })} className={inputCls} />
          <input placeholder="Phone Number" value={settings.contact_phone ?? ""} onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })} className={inputCls} />
          <input placeholder="Business Address" value={settings.business_address ?? ""} onChange={(e) => setSettings({ ...settings, business_address: e.target.value })} className={inputCls} />
          <button type="button" onClick={() => saveGroup("general", ["site_name", "contact_email", "contact_phone", "business_address"])} className={btnPrimaryCls}><Save className="h-3.5 w-3.5" /> Save General</button>
        </Card>

        {/* Payment */}
        <Card className="p-5 space-y-3 text-xs">
          <h2 className="text-sm font-bold">Payment &amp; System Settings</h2>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Currency" value={settings.currency ?? "BDT"} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} className={inputCls} />
            <input placeholder="Timezone" value={settings.timezone ?? "Asia/Dhaka"} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} className={inputCls} />
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={settings.cod_enabled === "true"} onChange={(e) => setSettings({ ...settings, cod_enabled: String(e.target.checked) })} /> Enable Cash on Delivery</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={settings.bkash_enabled === "true"} onChange={(e) => setSettings({ ...settings, bkash_enabled: String(e.target.checked) })} /> Enable bKash Gateway</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={settings.maintenance_mode === "true"} onChange={(e) => setSettings({ ...settings, maintenance_mode: String(e.target.checked) })} /> Maintenance Mode</label>
          <button type="button" onClick={() => saveGroup("system", ["currency", "timezone", "cod_enabled", "bkash_enabled", "maintenance_mode"])} className={btnPrimaryCls}><Save className="h-3.5 w-3.5" /> Save System</button>
        </Card>

        {/* Password */}
        <Card className="p-5 space-y-3 text-xs">
          <h2 className="text-sm font-bold">Change Admin Password</h2>
          <form onSubmit={changePassword} className="space-y-3">
            <input type="password" required placeholder="Current Password" value={pwd.currentPassword} onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })} className={inputCls} />
            <input type="password" required minLength={8} placeholder="New Password (min 8 chars)" value={pwd.newPassword} onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })} className={inputCls} />
            <button type="submit" className={btnPrimaryCls}>Update Password</button>
          </form>
        </Card>

        {/* 2FA */}
        <Card className="p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-600" /> Two-Factor Authentication (TOTP)</h2>
            <StatusBadge status={twoFA ? "ACTIVE" : "INACTIVE"} />
          </div>
          {twoFA ? (
            <button type="button" onClick={async () => { await apiFetch("/api/settings", { method: "POST", body: JSON.stringify({ kind: "DISABLE_2FA" }) }); toast("2FA disabled"); refreshAuth(); load(); }} className="rounded-xl bg-rose-600 px-4 py-2 font-semibold text-white">Disable 2FA</button>
          ) : (
            <div className="space-y-2.5">
              {!totpSetup ? (
                <button type="button" onClick={async () => { const res = await apiFetch<{ secret: string; uri: string }>("/api/settings", { method: "POST", body: JSON.stringify({ kind: "SETUP_2FA" }) }); setTotpSetup(res); }} className={btnSecondaryCls}>Generate Authenticator Secret</button>
              ) : (
                <>
                  <p className="font-mono bg-slate-100 dark:bg-slate-950 p-2.5 rounded-lg break-all">Secret: <strong>{totpSetup.secret}</strong></p>
                  <div className="flex gap-2">
                    <input placeholder="Enter 6-digit code" value={totpCode} onChange={(e) => setTotpCode(e.target.value)} className={inputCls} />
                    <button type="button" onClick={async () => { try { await apiFetch("/api/settings", { method: "POST", body: JSON.stringify({ kind: "ENABLE_2FA", code: totpCode }) }); toast("2FA Enabled!"); setTotpSetup(null); refreshAuth(); load(); } catch (err) { toast(err instanceof Error ? err.message : "Invalid code", "error"); } }} className={btnPrimaryCls}>Verify</button>
                  </div>
                </>
              )}
            </div>
          )}
        </Card>
      </div>

      {/* Active Sessions */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Active Sessions</h2></div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between px-5 py-3 gap-3">
              <div className="min-w-0">
                <p className="font-semibold truncate">{s.ipAddress} {s.id === currentSessionId && <span className="ml-1 rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-[10px]">Current</span>}</p>
                <p className="text-[11px] text-slate-400 truncate">{s.userAgent} · {formatDateTime(s.createdAt)}</p>
              </div>
              {s.id !== currentSessionId && (
                <button type="button" onClick={async () => { await apiFetch("/api/settings", { method: "POST", body: JSON.stringify({ kind: "REVOKE_SESSION", sessionId: s.id }) }); toast("Session revoked"); load(); }} className="text-rose-600 inline-flex items-center gap-1 font-semibold"><Trash2 className="h-3.5 w-3.5" /> Revoke</button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Login History */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Recent Login History</h2></div>
        <div className="overflow-x-auto max-h-64">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 sticky top-0 dark:bg-slate-800">
              <tr><th className="px-4 py-2">Email</th><th className="px-4 py-2">IP</th><th className="px-4 py-2">Result</th><th className="px-4 py-2">Reason</th><th className="px-4 py-2">Time</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loginHistory.map((h) => (
                <tr key={h.id}>
                  <td className="px-4 py-2">{h.email}</td>
                  <td className="px-4 py-2 font-mono">{h.ipAddress}</td>
                  <td className="px-4 py-2"><StatusBadge status={h.success ? "SUCCESS" : "FAILED"} /></td>
                  <td className="px-4 py-2 text-slate-500">{h.reason}</td>
                  <td className="px-4 py-2 text-slate-500">{formatDateTime(h.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
