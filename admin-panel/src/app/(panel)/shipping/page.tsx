"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Truck } from "lucide-react";
import { Card, ConfirmDialog, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatCurrency } from "@/lib/format";

interface ZoneItem {
  id: string;
  name: string;
  region: string;
  insideCityCharge: number;
  outsideCityCharge: number;
  freeShippingMin: number | null;
  partnerName: string | null;
  estimatedDays: string;
  status: string;
}

interface ShipmentRow {
  id: string;
  orderNumber: string;
  status: string;
  deliveryPartner: string | null;
  trackingNumber: string | null;
  estimatedDelivery: string | null;
  customer: { name: string };
}

export default function ShippingPage() {
  const { toast, can } = useAdmin();
  const [zones, setZones] = useState<ZoneItem[]>([]);
  const [shipments, setShipments] = useState<ShipmentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ZoneItem | null>(null);
  const [delTarget, setDelTarget] = useState<ZoneItem | null>(null);
  const [form, setForm] = useState({ name: "", region: "", insideCityCharge: "70", outsideCityCharge: "130", freeShippingMin: "5000", partnerName: "Pathao Courier", estimatedDays: "2-4 Business Days", status: "ACTIVE" });

  const [shipEdit, setShipEdit] = useState<ShipmentRow | null>(null);
  const [shipForm, setShipForm] = useState({ status: "SHIPPED", deliveryPartner: "", trackingNumber: "", estimatedDelivery: "" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ zones: ZoneItem[]; shipments: ShipmentRow[] }>("/api/shipping");
      setZones(res.zones);
      setShipments(res.shipments);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = { ...form, insideCityCharge: Number(form.insideCityCharge), outsideCityCharge: Number(form.outsideCityCharge), freeShippingMin: form.freeShippingMin ? Number(form.freeShippingMin) : null };
    if (editing) {
      await apiFetch(`/api/shipping/${editing.id}`, { method: "PATCH", body: JSON.stringify(body) });
      toast("Shipping zone updated");
    } else {
      await apiFetch("/api/shipping", { method: "POST", body: JSON.stringify(body) });
      toast("Shipping zone created");
    }
    setOpen(false);
    load();
  };

  const handleSaveShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipEdit) return;
    await apiFetch(`/api/orders/${shipEdit.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: shipForm.status,
        deliveryPartner: shipForm.deliveryPartner || null,
        trackingNumber: shipForm.trackingNumber || null,
        estimatedDelivery: shipForm.estimatedDelivery || null,
      }),
    });
    toast(`Updated tracking for ${shipEdit.orderNumber}`);
    setShipEdit(null);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Shipping & Delivery Management"
        subtitle="Configure delivery charges, free shipping rules, courier partners, and live tracking"
        actions={can("shipping", "write") && (
          <button type="button" onClick={() => { setEditing(null); setForm({ name: "", region: "", insideCityCharge: "70", outsideCityCharge: "130", freeShippingMin: "5000", partnerName: "", estimatedDays: "2-4 Business Days", status: "ACTIVE" }); setOpen(true); }} className={btnPrimaryCls}>
            <Plus className="h-4 w-4" /> Add Zone
          </button>
        )}
      />

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={4} cols={6} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Zone</th>
                  <th className="px-4 py-3">Inside City</th>
                  <th className="px-4 py-3">Outside City</th>
                  <th className="px-4 py-3">Free Shipping</th>
                  <th className="px-4 py-3">Partner / ETA</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {zones.map((z) => (
                  <tr key={z.id}>
                    <td className="px-4 py-3"><p className="font-semibold">{z.name}</p><p className="text-[11px] text-slate-500">{z.region}</p></td>
                    <td className="px-4 py-3 font-semibold">{formatCurrency(z.insideCityCharge)}</td>
                    <td className="px-4 py-3 font-semibold">{formatCurrency(z.outsideCityCharge)}</td>
                    <td className="px-4 py-3">{z.freeShippingMin ? `Over ${formatCurrency(z.freeShippingMin)}` : "—"}</td>
                    <td className="px-4 py-3"><p>{z.partnerName || "—"}</p><p className="text-[10px] text-slate-400">{z.estimatedDays}</p></td>
                    <td className="px-4 py-3"><StatusBadge status={z.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("shipping", "write") && <button type="button" onClick={() => { setEditing(z); setForm({ name: z.name, region: z.region, insideCityCharge: String(z.insideCityCharge), outsideCityCharge: String(z.outsideCityCharge), freeShippingMin: z.freeShippingMin ? String(z.freeShippingMin) : "", partnerName: z.partnerName ?? "", estimatedDays: z.estimatedDays, status: z.status }); setOpen(true); }} className="p-1.5 text-brand-600"><Pencil className="h-4 w-4" /></button>}
                      {can("shipping", "delete") && <button type="button" onClick={() => setDelTarget(z)} className="p-1.5 text-rose-600"><Trash2 className="h-4 w-4" /></button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Active Shipments &amp; Tracking</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
              <tr><th className="px-4 py-2.5">Order #</th><th className="px-4 py-2.5">Customer</th><th className="px-4 py-2.5">Partner</th><th className="px-4 py-2.5">Tracking #</th><th className="px-4 py-2.5">ETA</th><th className="px-4 py-2.5">Status</th><th className="px-4 py-2.5 text-right">Update</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {shipments.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5 font-bold text-brand-700">{s.orderNumber}</td>
                  <td className="px-4 py-2.5">{s.customer.name}</td>
                  <td className="px-4 py-2.5">{s.deliveryPartner || "Unassigned"}</td>
                  <td className="px-4 py-2.5 font-mono text-[11px]">{s.trackingNumber || "—"}</td>
                  <td className="px-4 py-2.5 text-slate-500">{s.estimatedDelivery ? s.estimatedDelivery.slice(0, 10) : "—"}</td>
                  <td className="px-4 py-2.5"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-2.5 text-right">
                    {can("shipping", "write") && (
                      <button
                        type="button"
                        onClick={() => {
                          setShipEdit(s);
                          setShipForm({
                            status: s.status,
                            deliveryPartner: s.deliveryPartner ?? "",
                            trackingNumber: s.trackingNumber ?? "",
                            estimatedDelivery: s.estimatedDelivery ? s.estimatedDelivery.slice(0, 10) : "",
                          });
                        }}
                        className={btnSecondaryCls}
                      >
                        <Truck className="h-3.5 w-3.5" /> Track
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Shipping Zone" : "Add Shipping Zone"} size="md">
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <input required placeholder="Zone Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
          <input required placeholder="Region / Districts" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" required placeholder="Inside City (৳)" value={form.insideCityCharge} onChange={(e) => setForm({ ...form, insideCityCharge: e.target.value })} className={inputCls} />
            <input type="number" required placeholder="Outside City (৳)" value={form.outsideCityCharge} onChange={(e) => setForm({ ...form, outsideCityCharge: e.target.value })} className={inputCls} />
          </div>
          <input type="number" placeholder="Free Shipping Min (৳)" value={form.freeShippingMin} onChange={(e) => setForm({ ...form, freeShippingMin: e.target.value })} className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Courier Partner" value={form.partnerName} onChange={(e) => setForm({ ...form, partnerName: e.target.value })} className={inputCls} />
            <input placeholder="Estimated Days" value={form.estimatedDays} onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })} className={inputCls} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Zone</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(shipEdit)} onClose={() => setShipEdit(null)} title={`Update Shipment — ${shipEdit?.orderNumber ?? ""}`} size="sm">
        <form onSubmit={handleSaveShipment} className="space-y-3 text-xs">
          <select value={shipForm.status} onChange={(e) => setShipForm({ ...shipForm, status: e.target.value })} className={inputCls}>
            <option value="CONFIRMED">Confirmed</option>
            <option value="PROCESSING">Processing</option>
            <option value="SHIPPED">Shipped</option>
            <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
            <option value="DELIVERED">Delivered</option>
          </select>
          <input placeholder="Courier Partner (e.g. Pathao)" value={shipForm.deliveryPartner} onChange={(e) => setShipForm({ ...shipForm, deliveryPartner: e.target.value })} className={inputCls} />
          <input placeholder="Tracking Number" value={shipForm.trackingNumber} onChange={(e) => setShipForm({ ...shipForm, trackingNumber: e.target.value })} className={inputCls} />
          <input type="date" value={shipForm.estimatedDelivery} onChange={(e) => setShipForm({ ...shipForm, estimatedDelivery: e.target.value })} className={inputCls} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShipEdit(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Tracking</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(delTarget)} title="Delete Zone?" description={`Delete "${delTarget?.name}"?`} onCancel={() => setDelTarget(null)} onConfirm={async () => { if (!delTarget) return; await apiFetch(`/api/shipping/${delTarget.id}`, { method: "DELETE" }); toast("Deleted"); setDelTarget(null); load(); }} />
    </div>
  );
}
