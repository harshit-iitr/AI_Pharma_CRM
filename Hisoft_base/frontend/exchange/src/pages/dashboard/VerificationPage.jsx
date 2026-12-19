import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Upload, AlertCircle, CheckCircle2, FileText, Clock, X, RefreshCw } from 'lucide-react';
import { useSelector } from 'react-redux';
import api from '../../api/axios';

export default function VerificationPage() {
  const { user } = useSelector((state) => state.auth);

  const [idType, setIdType] = useState('aadhaar');
  const [docNumber, setDocNumber] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [serverVerification, setServerVerification] = useState(null);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const fileInputRef = useRef(null);

  const isVerified = user?.role === 'verified_user' || serverVerification?.status === 'verified';

  const fetchStatus = async () => {
    try {
      const res = await api.get('/verifications/me');
      setServerVerification(res.data.verification);
    } catch (err) {
      console.error('Failed to load verification status:', err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size exceeds the 5MB limit.');
        return;
      }
      setSelectedFile(file);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select an ID document file to upload (PDF, JPG, PNG).');
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('id_type', idType);
    formData.append('document_masked_number', docNumber);
    formData.append('document', selectedFile);

    try {
      const res = await api.post('/verifications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccessMsg(res.data.message || 'Identification document submitted successfully!');
      setSelectedFile(null);
      setDocNumber('');
      await fetchStatus();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit document. Please check file format.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center space-x-2">
        <RefreshCw className="w-4 h-4 animate-spin text-[#0284c7]" />
        <span>Loading verification status...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Trust & Safety</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Government ID Verification Center
        </h1>
        <p className="text-xs text-slate-500">
          Upload an official identification card to earn a verified green badge on train swap offers and accommodation listings.
        </p>
      </div>

      {isVerified ? (
        <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3 hisoft-card">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-black text-emerald-950">
            Verified Community Member!
          </h2>
          <p className="text-xs text-emerald-800 max-w-md mx-auto">
            Your identity has been authenticated. The verified badge appears alongside your name on all seat exchange offers and listings.
          </p>
          {serverVerification && (
            <div className="text-[11px] text-emerald-700 font-mono pt-2">
              ID Type: {serverVerification.id_type.toUpperCase()} • Masked: {serverVerification.document_masked_number}
            </div>
          )}
        </div>
      ) : serverVerification && serverVerification.status === 'pending' ? (
        <div className="p-8 rounded-3xl bg-sky-50 border border-sky-200 text-center space-y-3 hisoft-card">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mx-auto shadow-sm">
            <Clock className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className="text-lg font-black text-sky-950">
            Document Under Moderation Review
          </h2>
          <p className="text-xs text-sky-800 max-w-md mx-auto">
            Your document has been securely stored in Microsoft SQL Server and is awaiting administrative approval. Typical review time is 2-4 hours.
          </p>
          <div className="pt-2 text-xs font-mono text-slate-600 space-y-1">
            <p>Submitted: {new Date(serverVerification.submitted_at).toLocaleString()}</p>
            <p>ID Type: {serverVerification.id_type.replace('_', ' ').toUpperCase()}</p>
            <p>Reference: {serverVerification.document_masked_number}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#bae6fd]/80 hisoft-card p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1">
            <span className="font-bold text-slate-800">Privacy Notice & Encryption:</span>
            <p>
              Uploaded identification documents are encrypted, stored in private server storage, and never exposed to other platform users. We recommend uploading masked copies (e.g. XXXX-XXXX-1234).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Document Type *
              </label>
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
              >
                <option value="aadhaar">Aadhaar Card (Masked)</option>
                <option value="driving_license">Driving License</option>
                <option value="passport">Passport</option>
                <option value="student_id">College / University Student ID</option>
                <option value="employment_badge">Corporate Employee ID</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Last 4 Digits / Reference *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. XXXX-XXXX-7894"
                value={docNumber}
                onChange={(e) => setDocNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Upload Document Scan / Photo *
            </label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
            />

            {selectedFile ? (
              <div className="border border-sky-300 rounded-2xl p-4 bg-sky-50/60 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="w-8 h-8 text-[#0284c7]" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">{selectedFile.name}</p>
                    <p className="text-[11px] text-slate-500">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-sky-200 rounded-2xl p-6 text-center hover:bg-sky-50/50 transition-colors cursor-pointer"
              >
                <Upload className="w-8 h-8 text-[#0284c7] mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">Click to choose a file or drag &amp; drop</p>
                <p className="text-[11px] text-slate-400 mt-1">PNG, JPG, PDF up to 5MB</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl hisoft-btn-primary font-black text-xs shadow-md disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Uploading Document to Server...</span>
              </>
            ) : (
              <span>Submit for Admin Moderation</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
