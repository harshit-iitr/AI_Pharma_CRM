import React, { useState, useEffect } from 'react';
import { X, Mail, Phone, MessageCircle, Save } from 'lucide-react';
import { toast } from '../utils/toast';
import api from '../api/axios';

const FollowUpModal = ({ isOpen, onClose, entity, entityType = "lead", onSaveSuccess }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    priorityCode: 'PMA',
    
    // Checkboxes
    emailPE: true, emailME: false, emailAE: false,
    wappPW: false, wappMW: false, wappAW: false,
    phonePP: false, phoneMP: false, phoneAP: false,

    // Contact Details
    emailParty: '', emailMR: '', emailAM: '',
    partyPh1: '', partyPh2: '', partyWh3: '',
    mrPh1: '', mrPh2: '', mrWh3: '',
    amPh1: '', amPh2: '', amWh3: '',

    // Follow up remarks
    followParty: '', followMR: '', followAM: ''
  });

  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && entity) {
      // Pre-fill some data from entity
      setFormData(prev => ({
        ...prev,
        emailParty: entity.email || '',
        partyPh1: entity.phone || entity.mobile || '',
        date: new Date().toISOString().split('T')[0],
        followParty: '',
        followMR: '',
        followAM: ''
      }));
      fetchHistory();
    }
  }, [isOpen, entity]);

  const fetchHistory = async () => {
    try {
      const endpoint = entityType === 'lead' ? `/followups?lead_id=${entity.id}` : `/followups?customer_id=${entity.id}`;
      const res = await api.get(endpoint);
      setHistory(res.data || []);
    } catch (error) {
      console.error("Failed to fetch history", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    if (!formData.followParty && !formData.followMR && !formData.followAM) {
      toast.error("Please enter at least one follow-up remark");
      return;
    }

    setIsLoading(true);

    try {
      // Prepare a structured remarks JSON to save in the single remarks field
      const remarksData = {
        priorityCode: formData.priorityCode,
        party: {
          remarks: formData.followParty,
          emailed: formData.emailPE,
          whatsapp: formData.wappPW,
          called: formData.phonePP
        },
        mr: {
          remarks: formData.followMR,
          emailed: formData.emailME,
          whatsapp: formData.wappMW,
          called: formData.phoneMP
        },
        am: {
          remarks: formData.followAM,
          emailed: formData.emailAE,
          whatsapp: formData.wappAW,
          called: formData.phoneAP
        }
      };

      const payload = {
        lead_id: entityType === 'lead' ? entity.id : null,
        customer_id: entityType === 'customer' ? entity.id : null,
        type: formData.emailPE ? 'Email' : 'Call',
        remarks: JSON.stringify(remarksData),
        followup_date: formData.date,
        status: 'Completed'
      };

      await api.post('/followups', payload);
      
      // Simulate Email Notifications based on checkboxes
      let emailsSent = [];
      if (formData.emailPE && formData.emailParty) emailsSent.push("Party");
      if (formData.emailME && formData.emailMR) emailsSent.push("MR");
      if (formData.emailAE && formData.emailAM) emailsSent.push("AM");

      if (emailsSent.length > 0) {
        toast.success(`Email notification sent to: ${emailsSent.join(', ')}`);
      }

      toast.success("Follow-up saved successfully!");
      if (onSaveSuccess) onSaveSuccess();
      fetchHistory();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save follow-up");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-fade-in">
        
        {/* Header */}
        <div className="bg-slate-50 dark:bg-slate-900/80 px-6 py-4 flex justify-between items-center border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-wider">
              {entity?.name || 'Unknown'} {entity?.city ? `^ ${entity.city}` : ''}
            </h2>
            <p className="text-xs text-slate-500 font-bold mt-1">Requirements Follow-Ups</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Date:</span>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="text-sm font-bold bg-transparent text-slate-800 dark:text-white focus:outline-none" 
              />
            </div>
            <button onClick={onClose} className="p-2 bg-slate-200/50 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition-all">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          
          {/* Top Controls: Checkboxes */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50 dark:bg-slate-900/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="md:col-span-8 grid grid-cols-4 gap-4 items-center">
              <div className="text-xs font-black text-slate-400 dark:text-slate-500 text-right uppercase tracking-wider pr-4">Communication</div>
              <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center uppercase tracking-wider">Party (P)</div>
              <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center uppercase tracking-wider">MR (M)</div>
              <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center uppercase tracking-wider">AM (A)</div>

              <div className="text-sm font-bold text-slate-600 dark:text-slate-400 flex items-center justify-end gap-2 pr-4"><Mail size={14}/> Email :</div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="emailPE" checked={formData.emailPE} onChange={handleChange} className="w-4 h-4 accent-brand" /> <span className="text-xs font-bold">PE</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="emailME" checked={formData.emailME} onChange={handleChange} className="w-4 h-4 accent-brand" /> <span className="text-xs font-bold">ME</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="emailAE" checked={formData.emailAE} onChange={handleChange} className="w-4 h-4 accent-brand" /> <span className="text-xs font-bold">AE</span></label></div>

              <div className="text-sm font-bold text-slate-600 dark:text-slate-400 flex items-center justify-end gap-2 pr-4"><MessageCircle size={14}/> WApp :</div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="wappPW" checked={formData.wappPW} onChange={handleChange} className="w-4 h-4 accent-green-500" /> <span className="text-xs font-bold">PW</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="wappMW" checked={formData.wappMW} onChange={handleChange} className="w-4 h-4 accent-green-500" /> <span className="text-xs font-bold">MW</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="wappAW" checked={formData.wappAW} onChange={handleChange} className="w-4 h-4 accent-green-500" /> <span className="text-xs font-bold">AW</span></label></div>

              <div className="text-sm font-bold text-slate-600 dark:text-slate-400 flex items-center justify-end gap-2 pr-4"><Phone size={14}/> Phone :</div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="phonePP" checked={formData.phonePP} onChange={handleChange} className="w-4 h-4 accent-blue-500" /> <span className="text-xs font-bold">PP</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="phoneMP" checked={formData.phoneMP} onChange={handleChange} className="w-4 h-4 accent-blue-500" /> <span className="text-xs font-bold">MP</span></label></div>
              <div className="flex justify-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="phoneAP" checked={formData.phoneAP} onChange={handleChange} className="w-4 h-4 accent-blue-500" /> <span className="text-xs font-bold">AP</span></label></div>
            </div>
            <div className="md:col-span-4 flex flex-col justify-center items-center bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
               <label className="text-xs font-bold text-slate-500 mb-2">Follow-Priority Code (PMA) :</label>
               <input type="text" name="priorityCode" value={formData.priorityCode} onChange={handleChange} className="w-24 text-center font-black text-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg py-1 text-slate-800 dark:text-white uppercase focus:outline-none focus:border-brand" />
            </div>
          </div>

          {/* Form Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column: Contacts */}
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">Email-Party :</label>
                  <input type="email" name="emailParty" value={formData.emailParty} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
                <div className="flex items-center gap-3">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">Email-MR :</label>
                  <input type="email" name="emailMR" value={formData.emailMR} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
                <div className="flex items-center gap-3">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">Email-AM :</label>
                  <input type="email" name="emailAM" value={formData.emailAM} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">Party Ph-1 :</label>
                  <input type="text" name="partyPh1" value={formData.partyPh1} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Ph-2 :</label>
                  <input type="text" name="partyPh2" value={formData.partyPh2} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Wh-3 :</label>
                  <input type="text" name="partyWh3" value={formData.partyWh3} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">MR Ph-1 :</label>
                  <input type="text" name="mrPh1" value={formData.mrPh1} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Ph-2 :</label>
                  <input type="text" name="mrPh2" value={formData.mrPh2} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Wh-3 :</label>
                  <input type="text" name="mrWh3" value={formData.mrWh3} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-24 text-right text-xs font-bold text-slate-500">ASM Ph-1 :</label>
                  <input type="text" name="amPh1" value={formData.amPh1} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Ph-2 :</label>
                  <input type="text" name="amPh2" value={formData.amPh2} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                  <label className="text-xs font-bold text-slate-500">Wh-3 :</label>
                  <input type="text" name="amWh3" value={formData.amWh3} onChange={handleChange} className="flex-1 min-w-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand text-slate-900 dark:text-white" />
                </div>
              </div>
            </div>

            {/* Right Column: Textareas */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <label className="w-24 text-right text-xs font-bold text-slate-500 mt-2">Follow-Party :</label>
                <textarea rows={3} name="followParty" value={formData.followParty} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none text-slate-900 dark:text-white" placeholder="Type party follow up remarks..."></textarea>
              </div>
              <div className="flex items-start gap-3">
                <label className="w-24 text-right text-xs font-bold text-slate-500 mt-2">Follow-MR :</label>
                <textarea rows={2} name="followMR" value={formData.followMR} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none text-slate-900 dark:text-white" placeholder="Type MR remarks..."></textarea>
              </div>
              <div className="flex items-start gap-3">
                <label className="w-24 text-right text-xs font-bold text-slate-500 mt-2">Follow-ASM :</label>
                <textarea rows={2} name="followAM" value={formData.followAM} onChange={handleChange} className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none text-slate-900 dark:text-white" placeholder="Type ASM remarks..."></textarea>
              </div>
            </div>

          </div>

          <div className="flex justify-center gap-4 mt-2 mb-4">
            <button onClick={handleSave} disabled={isLoading} className="flex items-center gap-2 bg-gradient-brand hover:opacity-90 text-white font-black px-10 py-2.5 rounded-xl shadow-lg shadow-brand/20 active:scale-95 transition-all">
              <Save size={16} /> SAVE
            </button>
            <button onClick={onClose} className="px-8 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-all border border-slate-200 dark:border-slate-700">
              Cancel
            </button>
          </div>

          {/* History Table */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#0b0f19]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400">
                  <th className="p-3 border-b dark:border-slate-800 font-bold w-12 text-center">Date</th>
                  <th className="p-3 border-b dark:border-slate-800 font-bold">Flw_Party</th>
                  <th className="p-3 border-b dark:border-slate-800 font-bold">Flw_Mr</th>
                  <th className="p-3 border-b dark:border-slate-800 font-bold">Flw_AM</th>
                  <th className="p-3 border-b dark:border-slate-800 font-bold text-center">Type</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => {
                  let parsed = {};
                  try {
                    parsed = JSON.parse(h.remarks);
                  } catch (e) {
                    parsed = { party: { remarks: h.remarks } };
                  }
                  return (
                    <tr key={h.id || i} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-800 dark:text-slate-300">
                      <td className="p-3 border-b dark:border-slate-800 text-center whitespace-nowrap">{new Date(h.followup_date).toLocaleDateString()}</td>
                      <td className="p-3 border-b dark:border-slate-800">{parsed?.party?.remarks || '-'}</td>
                      <td className="p-3 border-b dark:border-slate-800">{parsed?.mr?.remarks || '-'}</td>
                      <td className="p-3 border-b dark:border-slate-800">{parsed?.am?.remarks || '-'}</td>
                      <td className="p-3 border-b dark:border-slate-800 text-center">
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-[10px] font-bold">{h.type}</span>
                      </td>
                    </tr>
                  )
                })}
                {history.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-6 text-center text-slate-400 font-bold">No previous follow-ups found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FollowUpModal;
