import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import { 
  FileText, 
  Plus, 
  Calendar, 
  Calculator, 
  CreditCard, 
  TrendingUp,
  MoreVertical,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";


function GstForm() {
  const [form, setForm] = useState({
    mth: "",
    yr: new Date().getFullYear(),
    taxable: "",
    igst: "",
    sgst: "",
    cgst: "",
    bill_amount: ""
  });

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await api.get("/gst");
      setData(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching GST data:", err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert empty strings to 0 for tax fields to satisfy backend validation
      const payload = {
        ...form,
        igst: form.igst || 0,
        sgst: form.sgst || 0,
        cgst: form.cgst || 0,
        taxable: form.taxable || 0,
        bill_amount: form.bill_amount || 0
      };

      const response = await api.post("/gst", payload);
      fetchData();
      
      const msg = response.data.message || "saved successfully";
      toast.success(`GST Record ${msg}!`);
    } catch (err) {
      console.error("Error saving GST record:", err);
      toast.error("Failed to save GST record.");
    }
  };

  const exportToExcel = () => {
    if (data.length === 0) {
      toast.error("No data to export!");
      return;
    }
    
    const formattedData = data.map(item => ({
      "Month": item.mth,
      "Year": item.yr,
      "Taxable Amount (INR)": parseFloat(item.taxable || 0),
      "IGST (INR)": parseFloat(item.igst || 0),
      "SGST (INR)": parseFloat(item.sgst || 0),
      "CGST (INR)": parseFloat(item.cgst || 0),
      "Grand Total (INR)": parseFloat(item.bill_amount || 0)
    }));

    import('xlsx').then((XLSX) => {
      const worksheet = XLSX.utils.json_to_sheet(formattedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "GST Returns");
      XLSX.writeFile(workbook, `GST-Annual-Return-${new Date().getFullYear()}.xlsx`);
      toast.success("Excel sheet downloaded successfully!");
    }).catch(err => {
      console.error("Excel Exporter Error:", err);
      toast.error("Failed to load Excel exporter.");
    });
  };

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-hidden">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
              <div className="bg-[#4aa3a2]/10 text-[#3d8c8b] p-2 rounded-2xl">
                <FileText size={28} />
              </div>
              GST Annual Portal
            </h1>
            <p className="text-slate-500 mt-1">Manage monthly tax returns and billing annual summaries.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2">
            <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Sync Alpha</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* GST Entry Form */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-xl border border-white/50 p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 sticky top-8">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Plus size={20} className="text-[#4aa3a2]" />
                Tax Entry
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Month</label>
                    <select 
                      name="mth" 
                      value={form.mth} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-4 focus:ring-[#4aa3a2]/10 focus:border-[#4aa3a2] outline-none transition-all"
                      required
                    >
                      <option value="">Select</option>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Year</label>
                    <input 
                      type="number" 
                      name="yr" 
                      value={form.yr} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-4 focus:ring-[#4aa3a2]/10 focus:border-[#4aa3a2] outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Taxable Amount</label>
                  <div className="relative">
                    <Calculator className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      type="number" 
                      name="taxable" 
                      placeholder="0.00"
                      value={form.taxable} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3 rounded-2xl focus:ring-4 focus:ring-[#4aa3a2]/10 focus:border-[#4aa3a2] outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1 block text-center">IGST</label>
                    <input 
                      type="number" 
                      name="igst" 
                      placeholder="0"
                      value={form.igst} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-2 py-3 rounded-xl text-center focus:border-[#4aa3a2] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1 block text-center">SGST</label>
                    <input 
                      type="number" 
                      name="sgst" 
                      placeholder="0"
                      value={form.sgst} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-2 py-3 rounded-xl text-center focus:border-[#4aa3a2] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1 block text-center">CGST</label>
                    <input 
                      type="number" 
                      name="cgst" 
                      placeholder="0"
                      value={form.cgst} 
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-2 py-3 rounded-xl text-center focus:border-[#4aa3a2] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Total Bill Amount</label>
                  <input 
                    type="number" 
                    name="bill_amount" 
                    placeholder="Grand Total"
                    value={form.bill_amount} 
                    onChange={handleChange}
                    className="w-full bg-[#4aa3a2]/5 border-2 border-dashed border-[#4aa3a2]/30 px-4 py-4 rounded-2xl text-xl font-bold text-[#3d8c8b] text-center focus:border-[#4aa3a2] focus:bg-white outline-none transition-all"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#4aa3a2] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 mt-4"
                >
                  Save Tax Return
                  <TrendingUp size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Data Table */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Quick Stats Mini Bar */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center gap-4">
                    <div className="bg-emerald-50 text-emerald-500 p-3 rounded-2xl">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Status</p>
                        <p className="text-lg font-bold text-slate-700">All Filed</p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center gap-4">
                    <div className="bg-rose-50 text-rose-500 p-3 rounded-2xl">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Warning</p>
                        <p className="text-lg font-bold text-slate-700">0 Pending</p>
                    </div>
                </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="font-bold text-slate-800 text-lg">Annual Tax Summary</h2>
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    onClick={exportToExcel}
                    className="text-xs font-black bg-[#4aa3a2]/10 text-[#3d8c8b] px-3 py-1.5 rounded-xl hover:bg-[#4aa3a2]/20 transition-all border border-[#4aa3a2]/20 cursor-pointer"
                  >
                    Export Excel
                  </button>
                  <span className="text-xs font-black bg-slate-100 text-slate-500 px-3 py-1.5 rounded-xl uppercase">
                    {data.length} Records
                  </span>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left bg-slate-50/50 text-slate-400 text-xs font-black uppercase tracking-widest">
                      <th className="px-8 py-4 font-black">Month / Year</th>
                      <th className="px-8 py-4 font-black">Taxable</th>
                      <th className="px-8 py-4 font-black">Tax (I/S/C)</th>
                      <th className="px-8 py-4 font-black">Grand Total</th>
                      <th className="px-8 py-4 font-black text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {loading ? (
                      <tr><td colSpan="5" className="text-center py-20 text-slate-400 font-medium">Loading data...</td></tr>
                    ) : data.length > 0 ? (
                      data.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#4aa3a2]/10 group-hover:text-[#3d8c8b] transition-colors">
                                <Calendar size={18} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-800">{item.mth}</p>
                                <p className="text-xs text-slate-400">{item.yr}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <p className="font-bold text-slate-700">₹{parseFloat(item.taxable).toLocaleString('en-IN')}</p>
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex gap-1">
                                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold">I:{item.igst}</span>
                                <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded text-[10px] font-bold">S:{item.sgst}</span>
                                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold">C:{item.cgst}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <p className="font-black text-[#4aa3a2]">₹{parseFloat(item.bill_amount).toLocaleString('en-IN')}</p>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <button className="text-slate-300 hover:text-slate-600 transition-colors">
                              <MoreVertical size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center py-20 text-slate-400 font-medium italic">
                            No GST records found for the current period.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default GstForm;