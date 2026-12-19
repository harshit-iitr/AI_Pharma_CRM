import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  Stethoscope, ShoppingBag, Pill, MapPin, Plus, Search, Filter,
  Edit2, Trash2, X, CheckCircle2, Phone, Mail, Building, Award,
  Layers, ChevronRight, UserCheck, Shield
} from "lucide-react";

export default function PharmaMasters() {
  const [activeTab, setActiveTab] = useState("doctors"); // 'doctors' | 'chemists' | 'products' | 'territories'
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // Data states
  const [doctors, setDoctors] = useState([]);
  const [chemists, setChemists] = useState([]);
  const [products, setProducts] = useState([]);
  const [territories, setTerritories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [specialities, setSpecialities] = useState([]);
  const [users, setUsers] = useState([]);

  // Modals
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [showChemistModal, setShowChemistModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showTerritoryModal, setShowTerritoryModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Forms
  const [doctorForm, setDoctorForm] = useState({
    name: "", code: "", qualification: "", speciality_id: "", territory_id: "",
    category: "A", hospital_clinic: "", mobile: "", email: "", address: "",
    visit_frequency: "twice_month", potential_value: 0
  });

  const [chemistForm, setChemistForm] = useState({
    name: "", contact_person: "", mobile: "", email: "", territory_id: "",
    dl_number: "", gstin: "", type: "chemist", address: "", credit_limit: 0
  });

  const [productForm, setProductForm] = useState({
    name: "", brand_name: "", composition: "", division_id: "", pack_size: "",
    mrp: 0, pts: 0, ptr: 0, is_active: 1
  });

  const [territoryForm, setTerritoryForm] = useState({
    name: "", code: "", area_id: "", mr_user_id: "", description: ""
  });

  useEffect(() => {
    loadMasters();
  }, []);

  useEffect(() => {
    loadTabData();
  }, [activeTab, search]);

  const loadMasters = async () => {
    try {
      const [tRes, aRes, dRes, sRes, uRes] = await Promise.all([
        api.get("/pharma/territories"),
        api.get("/pharma/areas"),
        api.get("/pharma/divisions"),
        api.get("/pharma/specialities"),
        api.get("/users")
      ]);
      setTerritories(tRes.data || []);
      setAreas(aRes.data || []);
      setDivisions(dRes.data || []);
      setSpecialities(sRes.data || []);
      setUsers(uRes.data?.data || uRes.data || []);
    } catch (err) {
      console.error("Failed to load reference masters", err);
    }
  };

  const loadTabData = async () => {
    setLoading(true);
    try {
      const q = search ? `?search=${encodeURIComponent(search)}` : "";
      if (activeTab === "doctors") {
        const res = await api.get(`/pharma/doctors${q}`);
        setDoctors(res.data || []);
      } else if (activeTab === "chemists") {
        const res = await api.get(`/pharma/chemists${q}`);
        setChemists(res.data || []);
      } else if (activeTab === "products") {
        const res = await api.get(`/pharma/products${q}`);
        setProducts(res.data || []);
      } else if (activeTab === "territories") {
        const res = await api.get(`/pharma/territories`);
        setTerritories(res.data || []);
      }
    } catch (err) {
      console.error("Error loading tab data", err);
    } finally {
      setLoading(false);
    }
  };

  // DOCTOR ACTIONS
  const handleSaveDoctor = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...doctorForm,
        hospital_name: doctorForm.hospital_name || doctorForm.hospital_clinic,
        phone: doctorForm.phone || doctorForm.mobile,
        visit_frequency: doctorForm.visit_frequency === "weekly" ? 4 : doctorForm.visit_frequency === "monthly" ? 1 : 2
      };
      if (editingItem) {
        await api.put(`/pharma/doctors/${editingItem.id}`, payload);
      } else {
        await api.post("/pharma/doctors", payload);
      }
      setShowDoctorModal(false);
      setEditingItem(null);
      loadTabData();
    } catch (err) {
      alert("Error saving doctor: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteDoctor = async (id) => {
    if (!confirm("Delete this doctor?")) return;
    try {
      await api.delete(`/pharma/doctors/${id}`);
      loadTabData();
    } catch (err) {
      alert("Failed to delete doctor");
    }
  };

  // CHEMIST ACTIONS
  const handleSaveChemist = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...chemistForm,
        type: chemistForm.type === "chemist" ? "retail_chemist" : chemistForm.type,
        drug_license_no: chemistForm.drug_license_no || chemistForm.dl_number,
        gst_no: chemistForm.gst_no || chemistForm.gstin,
        phone: chemistForm.phone || chemistForm.mobile
      };
      if (editingItem) {
        await api.put(`/pharma/chemists/${editingItem.id}`, payload);
      } else {
        await api.post("/pharma/chemists", payload);
      }
      setShowChemistModal(false);
      setEditingItem(null);
      loadTabData();
    } catch (err) {
      alert("Error saving chemist: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteChemist = async (id) => {
    if (!confirm("Delete this chemist?")) return;
    try {
      await api.delete(`/pharma/chemists/${id}`);
      loadTabData();
    } catch (err) {
      alert("Failed to delete chemist");
    }
  };

  // PRODUCT ACTIONS
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/pharma/products/${editingItem.id}`, productForm);
      } else {
        await api.post("/pharma/products", productForm);
      }
      setShowProductModal(false);
      setEditingItem(null);
      loadTabData();
    } catch (err) {
      alert("Error saving product: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await api.delete(`/pharma/products/${id}`);
      loadTabData();
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  // TERRITORY ACTIONS
  const handleSaveTerritory = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/pharma/territories/${editingItem.id}`, territoryForm);
      } else {
        await api.post("/pharma/territories", territoryForm);
      }
      setShowTerritoryModal(false);
      setEditingItem(null);
      loadMasters();
      loadTabData();
    } catch (err) {
      alert("Error saving territory: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] dark:bg-[#070b14] overflow-hidden text-slate-800 dark:text-slate-100">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-[#0d1527]/80 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-gradient-to-tr from-cyan-600 to-teal-500 text-white rounded-lg shadow-sm">
                <Pill size={20} />
              </span>
              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  Pharma Field Masters
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  HCP Doctor Directory, Chemists & Stockists, Product Catalog & Field Hierarchy
                </p>
              </div>
            </div>

            {/* Search & Actions */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 w-48 md:w-60"
                />
              </div>

              {activeTab === "doctors" && (
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setDoctorForm({
                      name: "", code: "", qualification: "", speciality_id: "", territory_id: "",
                      category: "A", hospital_clinic: "", mobile: "", email: "", address: "",
                      visit_frequency: "twice_month", potential_value: 0
                    });
                    setShowDoctorModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
                >
                  <Plus size={14} /> Add Doctor
                </button>
              )}

              {activeTab === "chemists" && (
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setChemistForm({
                      name: "", contact_person: "", mobile: "", email: "", territory_id: "",
                      dl_number: "", gstin: "", type: "chemist", address: "", credit_limit: 0
                    });
                    setShowChemistModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
                >
                  <Plus size={14} /> Add Chemist
                </button>
              )}

              {activeTab === "products" && (
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setProductForm({
                      name: "", brand_name: "", composition: "", division_id: "", pack_size: "",
                      mrp: 0, pts: 0, ptr: 0, is_active: 1
                    });
                    setShowProductModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
                >
                  <Plus size={14} /> Add Product
                </button>
              )}

              {activeTab === "territories" && (
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setTerritoryForm({
                      name: "", code: "", area_id: "", mr_user_id: "", description: ""
                    });
                    setShowTerritoryModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
                >
                  <Plus size={14} /> Add Territory
                </button>
              )}
            </div>
          </div>

          {/* Master Tabs */}
          <div className="flex gap-2 mt-4 border-b border-slate-200 dark:border-slate-800 pb-px">
            {[
              { id: "doctors", label: "Doctors (HCP)", icon: Stethoscope, count: doctors.length },
              { id: "chemists", label: "Chemists & Stockists", icon: ShoppingBag, count: chemists.length },
              { id: "products", label: "Products & Brands", icon: Pill, count: products.length },
              { id: "territories", label: "Territories & Structure", icon: MapPin, count: territories.length }
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setSearch(""); }}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold transition-all border-b-2 -mb-px ${
                    active
                      ? "border-teal-600 text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-950/20"
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <Icon size={14} /> {tab.label}
                  <span className="text-[10px] px-1.5 py-0.2 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 font-bold ml-1">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Tab Content */}
        <main className="p-6">
          {/* TAB 1: DOCTORS */}
          {activeTab === "doctors" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Doctor Name</th>
                      <th className="py-2.5 px-3">Speciality / Qual.</th>
                      <th className="py-2.5 px-3">Hospital / Clinic</th>
                      <th className="py-2.5 px-3">Territory</th>
                      <th className="py-2.5 px-3 text-center">Class</th>
                      <th className="py-2.5 px-3">Contact</th>
                      <th className="py-2.5 px-3 text-right">Potential (₹)</th>
                      <th className="py-2.5 px-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {doctors.length > 0 ? (
                      doctors.map(d => (
                        <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                            Dr. {d.name}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                            {d.speciality?.name || "General"}
                            {d.qualification && <span className="text-[10px] text-slate-400 ml-1">({d.qualification})</span>}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{d.hospital_clinic || "-"}</td>
                          <td className="py-3 px-3 text-teal-600 dark:text-teal-400 font-semibold">{d.territory?.name || "-"}</td>
                          <td className="py-3 px-3 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              d.category === 'A' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' :
                              d.category === 'B' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400' :
                              'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}>
                              Category {d.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-slate-500">
                            <div>{d.mobile || "-"}</div>
                          </td>
                          <td className="py-3 px-3 text-right font-black text-slate-800 dark:text-white">
                            ₹{Number(d.potential_value || 0).toLocaleString()}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => {
                                  setEditingItem(d);
                                  setDoctorForm(d);
                                  setShowDoctorModal(true);
                                }}
                                className="p-1 text-slate-400 hover:text-teal-600 rounded"
                                title="Edit Doctor"
                              >
                                <Edit2 size={13} />
                              </button>
                              <button
                                onClick={() => handleDeleteDoctor(d.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                title="Delete Doctor"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-8 text-slate-400">
                          No doctors found. Click "+ Add Doctor" to create HCP records.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: CHEMISTS */}
          {activeTab === "chemists" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Chemist / Pharmacy</th>
                      <th className="py-2.5 px-3">Contact Person</th>
                      <th className="py-2.5 px-3">Territory</th>
                      <th className="py-2.5 px-3">Type</th>
                      <th className="py-2.5 px-3">DL Number</th>
                      <th className="py-2.5 px-3">Mobile</th>
                      <th className="py-2.5 px-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {chemists.length > 0 ? (
                      chemists.map(c => (
                        <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                            {c.name}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{c.contact_person || "-"}</td>
                          <td className="py-3 px-3 text-teal-600 dark:text-teal-400 font-semibold">{c.territory?.name || "-"}</td>
                          <td className="py-3 px-3">
                            <span className="capitalize px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {c.type}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">{c.dl_number || "-"}</td>
                          <td className="py-3 px-3 text-slate-500">{c.mobile || "-"}</td>
                          <td className="py-3 px-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => {
                                  setEditingItem(c);
                                  setChemistForm(c);
                                  setShowChemistModal(true);
                                }}
                                className="p-1 text-slate-400 hover:text-teal-600 rounded"
                                title="Edit Chemist"
                              >
                                <Edit2 size={13} />
                              </button>
                              <button
                                onClick={() => handleDeleteChemist(c.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                title="Delete Chemist"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-8 text-slate-400">
                          No chemists found. Click "+ Add Chemist" to register pharmacies.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCTS */}
          {activeTab === "products" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Brand Name</th>
                      <th className="py-2.5 px-3">Generic Composition</th>
                      <th className="py-2.5 px-3">Division</th>
                      <th className="py-2.5 px-3">Pack Size</th>
                      <th className="py-2.5 px-3 text-right">MRP (₹)</th>
                      <th className="py-2.5 px-3 text-right">PTS (₹)</th>
                      <th className="py-2.5 px-3 text-right">PTR (₹)</th>
                      <th className="py-2.5 px-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {products.length > 0 ? (
                      products.map(p => (
                        <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-cyan-500" />
                            {p.brand_name || p.name}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300 italic">{p.composition || "-"}</td>
                          <td className="py-3 px-3 text-teal-600 dark:text-teal-400 font-semibold">{p.division?.name || "General"}</td>
                          <td className="py-3 px-3 text-slate-500">{p.pack_size || "-"}</td>
                          <td className="py-3 px-3 text-right font-bold text-slate-800 dark:text-white">₹{p.mrp}</td>
                          <td className="py-3 px-3 text-right text-slate-500">₹{p.pts}</td>
                          <td className="py-3 px-3 text-right text-slate-500">₹{p.ptr}</td>
                          <td className="py-3 px-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => {
                                  setEditingItem(p);
                                  setProductForm(p);
                                  setShowProductModal(true);
                                }}
                                className="p-1 text-slate-400 hover:text-teal-600 rounded"
                                title="Edit Product"
                              >
                                <Edit2 size={13} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                title="Delete Product"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-8 text-slate-400">
                          No products found. Click "+ Add Product" to create catalogue items.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: TERRITORIES & HIERARCHY */}
          {activeTab === "territories" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                    Territory Hierarchy & Representative Allocation
                  </h3>
                  <p className="text-xs text-slate-400">Direct mapping between Field Territories and Medical Representatives (MR)</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Territory Name</th>
                      <th className="py-2.5 px-3">Code</th>
                      <th className="py-2.5 px-3">Area / Region</th>
                      <th className="py-2.5 px-3">Assigned MR</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {territories.length > 0 ? (
                      territories.map(t => (
                        <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <MapPin size={14} className="text-teal-500" />
                            {t.name}
                          </td>
                          <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{t.code || "-"}</td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{t.area?.name || "General Area"}</td>
                          <td className="py-3 px-3 font-bold text-slate-800 dark:text-white">
                            {t.mr?.name ? (
                              <span className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400">
                                <UserCheck size={13} /> {t.mr.name}
                              </span>
                            ) : (
                              <span className="text-amber-500 text-[11px] italic">Unassigned</span>
                            )}
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                              Active
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => {
                                setEditingItem(t);
                                setTerritoryForm(t);
                                setShowTerritoryModal(true);
                              }}
                              className="p-1 text-slate-400 hover:text-teal-600 rounded"
                              title="Edit Territory"
                            >
                              <Edit2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-8 text-slate-400">
                          No territories configured. Click "+ Add Territory" to map territories.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* DOCTOR MODAL */}
      {showDoctorModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingItem ? "Edit Doctor" : "Register Doctor (HCP)"}
              </h3>
              <button onClick={() => setShowDoctorModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveDoctor} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Doctor Name *</label>
                  <input
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={doctorForm.name}
                    onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Qualification</label>
                  <input
                    placeholder="e.g. MBBS, MD (Cardio)"
                    value={doctorForm.qualification}
                    onChange={(e) => setDoctorForm({ ...doctorForm, qualification: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory *</label>
                  <select
                    required
                    value={doctorForm.territory_id}
                    onChange={(e) => setDoctorForm({ ...doctorForm, territory_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">Select Territory</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Speciality</label>
                  <select
                    value={doctorForm.speciality_id}
                    onChange={(e) => setDoctorForm({ ...doctorForm, speciality_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">Select Speciality</option>
                    {specialities.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Category / Tier</label>
                  <select
                    value={doctorForm.category}
                    onChange={(e) => setDoctorForm({ ...doctorForm, category: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="A">Category A (High)</option>
                    <option value="B">Category B (Med)</option>
                    <option value="C">Category C (Low)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Visit Frequency</label>
                  <select
                    value={doctorForm.visit_frequency}
                    onChange={(e) => setDoctorForm({ ...doctorForm, visit_frequency: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="twice_month">Twice a Month</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Monthly Potential (₹)</label>
                  <input
                    type="number"
                    value={doctorForm.potential_value}
                    onChange={(e) => setDoctorForm({ ...doctorForm, potential_value: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Hospital / Clinic</label>
                  <input
                    placeholder="e.g. Apollo Hospital"
                    value={doctorForm.hospital_clinic}
                    onChange={(e) => setDoctorForm({ ...doctorForm, hospital_clinic: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Mobile</label>
                  <input
                    placeholder="e.g. 9876543210"
                    value={doctorForm.mobile}
                    onChange={(e) => setDoctorForm({ ...doctorForm, mobile: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowDoctorModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold shadow"
                >
                  Save Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHEMIST MODAL */}
      {showChemistModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingItem ? "Edit Chemist" : "Add Chemist / Stockist"}
              </h3>
              <button onClick={() => setShowChemistModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveChemist} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Shop / Firm Name *</label>
                  <input
                    required
                    placeholder="e.g. Sanjeevani Medical"
                    value={chemistForm.name}
                    onChange={(e) => setChemistForm({ ...chemistForm, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Contact Person</label>
                  <input
                    placeholder="e.g. Ramesh Shah"
                    value={chemistForm.contact_person}
                    onChange={(e) => setChemistForm({ ...chemistForm, contact_person: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory *</label>
                  <select
                    required
                    value={chemistForm.territory_id}
                    onChange={(e) => setChemistForm({ ...chemistForm, territory_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">Select Territory</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Entity Type</label>
                  <select
                    value={chemistForm.type}
                    onChange={(e) => setChemistForm({ ...chemistForm, type: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="chemist">Retail Chemist</option>
                    <option value="stockist">Authorized Stockist</option>
                    <option value="hospital_pharmacy">Hospital Pharmacy</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Drug License (DL) No.</label>
                  <input
                    placeholder="e.g. MH-MZ-12345"
                    value={chemistForm.dl_number}
                    onChange={(e) => setChemistForm({ ...chemistForm, dl_number: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Mobile</label>
                  <input
                    placeholder="e.g. 9812345678"
                    value={chemistForm.mobile}
                    onChange={(e) => setChemistForm({ ...chemistForm, mobile: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowChemistModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold shadow"
                >
                  Save Chemist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingItem ? "Edit Product" : "Add Product / Brand"}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Brand Name *</label>
                  <input
                    required
                    placeholder="e.g. Cardio-50"
                    value={productForm.brand_name || productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, brand_name: e.target.value, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Division</label>
                  <select
                    value={productForm.division_id}
                    onChange={(e) => setProductForm({ ...productForm, division_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">General Division</option>
                    {divisions.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Generic Composition</label>
                <input
                  placeholder="e.g. Atenolol 50mg + Chlorthalidone 12.5mg"
                  value={productForm.composition}
                  onChange={(e) => setProductForm({ ...productForm, composition: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">MRP (₹) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.mrp}
                    onChange={(e) => setProductForm({ ...productForm, mrp: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">PTS (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.pts}
                    onChange={(e) => setProductForm({ ...productForm, pts: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">PTR (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.ptr}
                    onChange={(e) => setProductForm({ ...productForm, ptr: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Pack Size</label>
                <input
                  placeholder="e.g. 10x10 Strip, 100ml Syrup"
                  value={productForm.pack_size}
                  onChange={(e) => setProductForm({ ...productForm, pack_size: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold shadow"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TERRITORY MODAL */}
      {showTerritoryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingItem ? "Edit Territory" : "Add Territory"}
              </h3>
              <button onClick={() => setShowTerritoryModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveTerritory} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory Name *</label>
                  <input
                    required
                    placeholder="e.g. South Mumbai"
                    value={territoryForm.name}
                    onChange={(e) => setTerritoryForm({ ...territoryForm, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory Code</label>
                  <input
                    placeholder="e.g. TER-MUM-S"
                    value={territoryForm.code}
                    onChange={(e) => setTerritoryForm({ ...territoryForm, code: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Area *</label>
                  <select
                    required
                    value={territoryForm.area_id}
                    onChange={(e) => setTerritoryForm({ ...territoryForm, area_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">Select Area</option>
                    {areas.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Assigned MR</label>
                  <select
                    value={territoryForm.mr_user_id}
                    onChange={(e) => setTerritoryForm({ ...territoryForm, mr_user_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">Unassigned</option>
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowTerritoryModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold shadow"
                >
                  Save Territory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
