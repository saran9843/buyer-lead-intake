"use client";
import React, { useEffect, useState } from "react";
import Papa from "papaparse";

type Lead = {
  id: string;
  firstName: string;
  lastName?: string;
  email?: string;
  phone?: string;
  status?: string;
  source?: string;
  budget?: number;
  notes?: string;
  createdAt?: string;
};

export default function LeadManager() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [newFirst, setNewFirst] = useState("");

  async function fetchLeads() {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    const res = await fetch(`/api/leads?${params.toString()}`);
    const data = await res.json();
    setLeads(data.leads ?? []);
    setLoading(false);
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  async function handleAdd() {
    if (!newFirst.trim()) return;
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName: newFirst }),
    });
    const data = await res.json();
    if (data.lead) {
      setLeads(prev => [data.lead, ...prev]);
      setNewFirst("");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this lead?")) return;
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    setLeads(prev => prev.filter(l => l.id !== id));
  }

  async function handleEdit(lead: Lead) {
    const newName = prompt("Enter new first name:", lead.firstName);
    if (!newName) return;
    const res = await fetch(`/api/leads/${lead.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName: newName }),
    });
    const data = await res.json();
    if (data.lead) {
      setLeads(prev => prev.map(l => (l.id === lead.id ? data.lead : l)));
    }
  }

  function exportCSV() {
    const csv = Papa.unparse(leads);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";
    a.click();
  }

  function importCSV(file: File) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results: { data: any[] }) => {
        const rows = results.data as any[];
        for (const row of rows) {
          await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              firstName: row.firstName ?? row.first_name ?? "Unknown",
              lastName: row.lastName ?? row.last_name,
              email: row.email,
              phone: row.phone,
              notes: row.notes,
              source: row.source,
              budget: row.budget ? Number(row.budget) : undefined,
            }),
          });
        }
        await fetchLeads();
      },
    });
  }

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* Search & Filters */}
      <div className="mb-4 flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="border p-2 rounded"/>
        <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded">
          <option value="">All statuses</option>
          <option value="new">new</option>
          <option value="contacted">contacted</option>
          <option value="qualified">qualified</option>
          <option value="lost">lost</option>
          <option value="won">won</option>
        </select>
        <button onClick={fetchLeads} className="px-3 py-2 bg-blue-600 text-white rounded">Search</button>
      </div>

      {/* Add + CSV */}
      <div className="mb-4 flex gap-2">
        <input value={newFirst} onChange={e => setNewFirst(e.target.value)} placeholder="First name" className="border p-2 rounded"/>
        <button onClick={handleAdd} className="px-3 py-2 bg-green-600 text-white rounded">Add</button>
        <button onClick={exportCSV} className="px-3 py-2 border rounded">Export CSV</button>
        <label className="px-3 py-2 border rounded cursor-pointer">
          Import CSV
          <input type="file" accept=".csv" onChange={(e) => {
            if (e.target.files && e.target.files[0]) importCSV(e.target.files[0]);
          }} className="hidden"/>
        </label>
      </div>

      {/* Table */}
      {loading ? <div>Loading…</div> : (
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Status</th>
              <th className="p-2">Notes</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(l => (
              <tr key={l.id} className="border-t">
                <td className="p-2">{l.firstName} {l.lastName}</td>
                <td className="p-2">{l.email}</td>
                <td className="p-2">{l.phone}</td>
                <td className="p-2">{l.status}</td>
                <td className="p-2">{l.notes}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => handleEdit(l)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(l.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
