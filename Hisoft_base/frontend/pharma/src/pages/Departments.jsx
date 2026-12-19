import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { ShieldOff, Plus, Search, Pencil, Trash2, X, Building2, Briefcase } from "lucide-react";

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function SimpleForm({ fields, initial, onSave, onClose, saving }) {
  const [form, setForm] = useState(initial || {});
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const handleSubmit = async (e) => { e.preventDefault(); await onSave(form); };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map(f => (
        <div key={f.key}>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">{f.label}</label>
          {f.type === "select" ? (
            <select value={form[f.key] || ""} onChange={e => set(f.key, e.target.value)}
              className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
              <option value="">Select {f.label}</option>
              {f.options?.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea value={form[f.key] || ""} onChange={e => set(f.key, e.target.value)} rows={3}
              placeholder={f.placeholder}
              className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors resize-none" />
          ) : (
            <input required={f.required} value={form[f.key] || ""} onChange={e => set(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors" />
          )}
        </div>
      ))}
      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-655 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update" : "Save"}
        </button>
      </div>
    </form>
  );
}

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("departments");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    Promise.all([api.get("/departments"), api.get("/designations")])
      .then(([dRes, desRes]) => { setDepartments(dRes.data); setDesignations(desRes.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleSaveDept = async (form) => {
    setSaving(true);
    try {
      if (editItem) {
        const res = await api.put(`/departments/${editItem.id}`, form);
        setDepartments(prev => prev.map(d => d.id === editItem.id ? res.data : d));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/departments", form);
        setDepartments(prev => [...prev, res.data]);
        toast("Department created!", "success");
      }
      setShowModal(false); setEditItem(null);
    } catch { toast("Failed!", "error"); }
    finally { setSaving(false); }
  };

  const handleSaveDes = async (form) => {
    setSaving(true);
    try {
      if (editItem) {
        const res = await api.put(`/designations/${editItem.id}`, form);
        setDesignations(prev => prev.map(d => d.id === editItem.id ? res.data : d));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/designations", form);
        setDesignations(prev => [...prev, res.data]);
        toast("Designation created!", "success");
      }
      setShowModal(false); setEditItem(null);
    } catch { toast("Failed!", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, type) => {
    if (!confirm(`Delete this ${type}?`)) return;
    try {
      await api.delete(`/${type}s/${id}`);
      if (type === "department") setDepartments(prev => prev.filter(d => d.id !== id));
      else setDesignations(prev => prev.filter(d => d.id !== id));
      toast("Deleted!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const isDept = activeTab === "departments";

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <Building2 className="text-brand" size={26} /> Org Structure
            </h1>
            <p className="text-slate-550 dark:text-slate-400 text-sm mt-1">Manage departments and designations</p>
          </div>
          <button onClick={() => { setEditItem(null); setShowModal(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
            <Plus size={16} /> Add {isDept ? "Department" : "Designation"}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 w-fit shadow-sm">
          {[{ id: "departments", label: "Departments", icon: Building2 }, { id: "designations", label: "Designations", icon: Briefcase }].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === t.id ? "bg-brand text-white" : "text-slate-655 dark:text-slate-450 hover:text-slate-800 dark:hover:text-white"}`}>
              <t.icon size={13} /> {t.label}
            </button>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-6 max-w-xs">
          <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Departments</p>
            <p className="text-2xl font-black text-slate-800 dark:text-white">{departments.length}</p>
          </div>
          <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Designations</p>
            <p className="text-2xl font-black text-brand">{designations.length}</p>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {isDept ? departments.map(d => (
              <div key={d.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-slate-300 dark:hover:border-slate-600 transition-all shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand/10 text-brand rounded-xl flex items-center justify-center">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 dark:text-white text-sm">{d.name}</h3>
                      <p className="text-[10px] text-slate-500">{d.designations?.length || 0} designations</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => { setEditItem(d); setShowModal(true); }} className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer"><Pencil size={12} /></button>
                    <button onClick={() => handleDelete(d.id, "department")} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg cursor-pointer"><Trash2 size={12} /></button>
                  </div>
                </div>
                {d.description && <p className="text-xs text-slate-500 mt-2">{d.description}</p>}
                {d.designations?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {d.designations.map(des => (
                      <span key={des.id} className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-transparent rounded-lg">{des.name}</span>
                    ))}
                  </div>
                )}
              </div>
            )) : designations.map(d => (
              <div key={d.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-slate-300 dark:hover:border-slate-600 transition-all flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-violet-500/10 text-violet-600 dark:text-violet-400 rounded-xl flex items-center justify-center">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 dark:text-white text-sm">{d.name}</h3>
                    {d.department && <p className="text-[10px] text-slate-500">{d.department.name}</p>}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => { setEditItem(d); setShowModal(true); }} className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer"><Pencil size={12} /></button>
                  <button onClick={() => handleDelete(d.id, "designation")} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg cursor-pointer"><Trash2 size={12} /></button>
                </div>
              </div>
            ))}

            {/* Empty state */}
            {(isDept ? departments : designations).length === 0 && (
              <div className="col-span-full text-center py-20">
                {isDept ? <Building2 size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" /> : <Briefcase size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />}
                <p className="text-slate-500 font-bold">No {isDept ? "departments" : "designations"} yet</p>
                <button onClick={() => setShowModal(true)}
                  className="mt-3 px-4 py-2 bg-gradient-brand text-white rounded-xl text-xs font-black hover:opacity-90 cursor-pointer">
                  + Add {isDept ? "Department" : "Designation"}
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {showModal && (
        <Modal title={`${editItem ? "Edit" : "Add"} ${isDept ? "Department" : "Designation"}`} onClose={() => { setShowModal(false); setEditItem(null); }}>
          <SimpleForm
            initial={editItem}
            saving={saving}
            onClose={() => { setShowModal(false); setEditItem(null); }}
            onSave={isDept ? handleSaveDept : handleSaveDes}
            fields={isDept ? [
              { key: "name", label: "Name", required: true, placeholder: "Department name..." },
              { key: "description", label: "Description", type: "textarea", placeholder: "Optional description..." },
            ] : [
              { key: "name", label: "Designation Name", required: true, placeholder: "Designation title..." },
              { key: "department_id", label: "Department", type: "select", options: departments.map(d => ({ value: d.id, label: d.name })) },
            ]}
          />
        </Modal>
      )}
    </div>
  );
}
