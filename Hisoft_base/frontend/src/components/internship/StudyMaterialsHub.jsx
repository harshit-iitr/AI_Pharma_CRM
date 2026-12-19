import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Video, FileText, Search, Filter, ExternalLink, 
  Sparkles, Layers, ShieldCheck, CheckCircle2, Play, Building2, 
  Clock, Tag, Eye, X, ArrowRight, Lock, Award,
  UploadCloud, FileSpreadsheet, PlusCircle, Check, AlertCircle, Download, RefreshCw, Trash2, FileCheck, HelpCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

export default function StudyMaterialsHub() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTrack, setActiveTrack] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeAccess, setActiveAccess] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(!!localStorage.getItem('access_token'));
  }, []);

  // ─── Import & Upload Modal State ───
  const [showImportModal, setShowImportModal] = useState(false);
  const [importTab, setImportTab] = useState('excel'); // 'excel' | 'pdf' | 'manual'
  
  // Excel / CSV state
  const [excelFile, setExcelFile] = useState(null);
  const [excelPreviewData, setExcelPreviewData] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const excelInputRef = useRef(null);

  // PDF Upload state
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfForm, setPdfForm] = useState({
    title: '',
    track: 'Full-Stack Web & ERP',
    category: 'Study Material',
    level: 'Intermediate',
    access_type: 'free',
    short_description: '',
    detailed_description: '',
    duration: '',
    company_name: 'Hyper InfoSoft Technologies',
    tags: 'ERP, Architecture, Notes'
  });
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const pdfInputRef = useRef(null);

  // Manual Add state
  const [manualForm, setManualForm] = useState({
    title: '',
    track: 'Full-Stack Web & ERP',
    category: 'Study Material',
    level: 'Beginner',
    access_type: 'free',
    short_description: '',
    detailed_description: '',
    resource_url: '',
    duration: '45 Mins',
    company_name: 'Hyper InfoSoft Technologies',
    tags: 'ERP, Web, Notes'
  });
  const [isSavingManual, setIsSavingManual] = useState(false);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const params = new URLSearchParams();
      if (activeTrack !== 'all') params.append('track', activeTrack);
      if (activeCategory !== 'all') params.append('category', activeCategory);
      if (activeAccess !== 'all') params.append('access_type', activeAccess);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());

      const res = await fetch(`${baseUrl}/internship/materials?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setMaterials(json.data || []);
      }
    } catch (err) {
      console.warn('Could not fetch materials:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [activeTrack, activeCategory, activeAccess]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMaterials();
  };

  // ─── Excel / CSV File Parsing ───
  const handleExcelFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExcelFile(file);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const rawJson = XLSX.utils.sheet_to_json(ws);

        if (!rawJson || rawJson.length === 0) {
          toast.error('The selected file has no data rows.');
          return;
        }

        // Normalize rows to standard keys
        const cleanedRows = rawJson.map((row, idx) => {
          const getVal = (...keys) => {
            for (const k of keys) {
              for (const rowKey of Object.keys(row)) {
                if (rowKey.toLowerCase().replace(/[^a-z]/g, '') === k.toLowerCase().replace(/[^a-z]/g, '')) {
                  return row[rowKey];
                }
              }
            }
            return null;
          };

          const title = getVal('title', 'name', 'topic') || `Study Topic #${idx + 1}`;
          const track = getVal('track', 'technology', 'domain') || 'Full-Stack Web & ERP';
          const category = getVal('category', 'type') || 'Study Material';
          const level = getVal('level', 'difficulty') || 'Intermediate';
          const accessType = String(getVal('access_type', 'access', 'plan') || 'free').toLowerCase() === 'paid' ? 'paid' : 'free';
          const shortDesc = getVal('short_description', 'description', 'summary') || `Technical syllabus and reference for ${title}.`;
          const detailedDesc = getVal('detailed_description', 'content', 'syllabus') || shortDesc;
          const resourceUrl = getVal('resource_url', 'url', 'link') || '';
          const duration = getVal('duration', 'time', 'pages') || 'Self-Paced';
          const company = getVal('company_name', 'company', 'provider') || 'Hyper InfoSoft Technologies';
          const tagsRaw = getVal('tags', 'keywords') || track;
          const tags = Array.isArray(tagsRaw) ? tagsRaw : String(tagsRaw).split(',').map(s => s.trim()).filter(Boolean);

          return {
            id: 'temp-' + idx,
            title,
            track,
            category,
            level,
            access_type: accessType,
            short_description: shortDesc,
            detailed_description: detailedDesc,
            resource_url: resourceUrl,
            duration,
            company_name: company,
            tags
          };
        });

        setExcelPreviewData(cleanedRows);
        toast.success(`Parsed ${cleanedRows.length} study materials from "${file.name}"!`);
      } catch (err) {
        console.error('Error parsing spreadsheet:', err);
        toast.error('Could not parse file. Please upload a valid .xlsx, .xls, or .csv file.');
      }
    };
    reader.readAsBinaryString(file);
  };

  // ─── Confirm Excel/CSV Import ───
  const handleConfirmImport = async () => {
    if (!excelPreviewData || excelPreviewData.length === 0) {
      toast.error('No materials to import. Please select an Excel or CSV file.');
      return;
    }

    setIsImporting(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const res = await fetch(`${baseUrl}/internship/materials/import`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ materials: excelPreviewData })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || `Imported ${excelPreviewData.length} study materials into database!`);
        setShowImportModal(false);
        setExcelFile(null);
        setExcelPreviewData([]);
        fetchMaterials();
      } else {
        toast.error(data.message || 'Import failed on server.');
      }
    } catch (err) {
      console.error('Import error:', err);
      toast.error('Could not connect to backend API: ' + err.message);
    } finally {
      setIsImporting(false);
    }
  };

  // ─── PDF Selection & Upload Handlers ───
  const handlePdfFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      toast.error('Please select a valid PDF file (.pdf).');
      return;
    }

    setPdfFile(file);
    const rawName = file.name.replace(/\.pdf$/i, '').replace(/[_-]/g, ' ');
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);

    setPdfForm(prev => ({
      ...prev,
      title: prev.title || rawName,
      duration: prev.duration || `${sizeInMb} MB • PDF Reference Notes`,
      short_description: prev.short_description || `Official technical documentation and notes: ${rawName}. Downloadable guide for interns.`
    }));
    toast.success(`PDF selected: ${file.name} (${sizeInMb} MB)`);
  };

  const handlePdfUploadSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile) {
      toast.error('Please choose a PDF file to upload.');
      return;
    }
    if (!pdfForm.title.trim()) {
      toast.error('Please enter a title for the study material.');
      return;
    }

    setIsUploadingPdf(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const formData = new FormData();
      formData.append('file', pdfFile);
      formData.append('title', pdfForm.title);
      formData.append('track', pdfForm.track);
      formData.append('category', pdfForm.category);
      formData.append('level', pdfForm.level);
      formData.append('access_type', pdfForm.access_type);
      formData.append('short_description', pdfForm.short_description);
      formData.append('detailed_description', pdfForm.detailed_description || pdfForm.short_description);
      formData.append('duration', pdfForm.duration);
      formData.append('company_name', pdfForm.company_name);
      formData.append('tags', pdfForm.tags);

      const res = await fetch(`${baseUrl}/internship/materials/upload-pdf`, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || 'PDF study material uploaded successfully!');
        setShowImportModal(false);
        setPdfFile(null);
        setPdfForm({
          title: '',
          track: 'Full-Stack Web & ERP',
          category: 'Study Material',
          level: 'Intermediate',
          access_type: 'free',
          short_description: '',
          detailed_description: '',
          duration: '',
          company_name: 'Hyper InfoSoft Technologies',
          tags: 'ERP, Architecture, Notes'
        });
        fetchMaterials();
      } else {
        toast.error(data.message || 'Upload failed.');
      }
    } catch (err) {
      console.error('PDF upload error:', err);
      toast.error('Upload failed: ' + err.message);
    } finally {
      setIsUploadingPdf(false);
    }
  };

  // ─── Manual Material Add Handler ───
  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!manualForm.title.trim()) {
      toast.error('Please enter a title.');
      return;
    }

    setIsSavingManual(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const payload = {
        ...manualForm,
        tags: manualForm.tags.split(',').map(s => s.trim()).filter(Boolean)
      };

      const res = await fetch(`${baseUrl}/internship/materials`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success('Study material created successfully!');
        setShowImportModal(false);
        setManualForm({
          title: '',
          track: 'Full-Stack Web & ERP',
          category: 'Study Material',
          level: 'Beginner',
          access_type: 'free',
          short_description: '',
          detailed_description: '',
          resource_url: '',
          duration: '45 Mins',
          company_name: 'Hyper InfoSoft Technologies',
          tags: 'ERP, Web, Notes'
        });
        fetchMaterials();
      } else {
        toast.error(data.message || 'Failed to save material.');
      }
    } catch (err) {
      toast.error('Failed to connect: ' + err.message);
    } finally {
      setIsSavingManual(false);
    }
  };

  // ─── Download Sample Excel/CSV Template ───
  const handleDownloadSampleTemplate = () => {
    const sampleRows = [
      {
        title: 'Python OOP & Design Patterns',
        track: 'Python',
        category: 'Study Material',
        level: 'Intermediate',
        access_type: 'free',
        short_description: 'Complete guide to Object Oriented Programming in Python with real code examples.',
        detailed_description: 'Learn classes, inheritance, polymorphism, decorators, and dataclasses in Python 3.12 with production examples.',
        resource_url: 'https://docs.python.org/3/tutorial/classes.html',
        duration: '45 Mins',
        company_name: 'Hyper InfoSoft Technologies',
        tags: 'Python,OOP,Backend'
      },
      {
        title: 'Enterprise ERP Microservices Architecture',
        track: 'Full-Stack Web & ERP',
        category: 'Video Tutorial',
        level: 'Advanced',
        access_type: 'paid',
        short_description: 'Masterclass on scalable multi-tenant ERP microservices using Laravel 11 and React 19.',
        detailed_description: 'Full in-depth walkthrough of database isolation, JWT SSO authentication, and queue-driven barcode scanning.',
        resource_url: 'https://hyperinfosoft.com/internship/tracks',
        duration: '2.5 Hours',
        company_name: 'Hyper InfoSoft Technologies',
        tags: 'ERP,Microservices,Laravel,React'
      },
      {
        title: 'Docker & Kubernetes Deployment Blueprint',
        track: 'Cloud & DevOps',
        category: 'Study Material',
        level: 'Intermediate',
        access_type: 'paid',
        short_description: 'Complete step-by-step production containerization guide for cloud deployments.',
        detailed_description: 'Containerize monolithic and microservice apps, configure multi-stage builds, ingress controllers, and auto-scaling.',
        resource_url: 'https://kubernetes.io/docs/home/',
        duration: '18 Pages',
        company_name: 'HiSoft Cloud Labs',
        tags: 'Docker,Kubernetes,AWS,DevOps'
      },
      {
        title: 'Java Spring Boot REST API Foundations',
        track: 'Java',
        category: 'Study Material',
        level: 'Beginner',
        access_type: 'free',
        short_description: 'Introduction to developing RESTful web services using Java and Spring Boot.',
        detailed_description: 'Learn dependency injection, JPA Hibernate repositories, and Swagger API documentation.',
        resource_url: 'https://spring.io/guides',
        duration: '60 Mins',
        company_name: 'Oracle / HiSoft',
        tags: 'Java,SpringBoot,REST,JPA'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(sampleRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Materials');
    XLSX.writeFile(wb, 'HiSoft_Study_Materials_Template.xlsx');
    toast.success('Excel sample template downloaded!');
  };

  const tracks = [
    { id: 'all', label: 'All Technologies' },
    { id: 'Python', label: '🐍 Python' },
    { id: 'Java', label: '☕ Java' },
    { id: 'Full-Stack Web & ERP', label: '🌐 Web & ERP' },
    { id: 'Cloud & DevOps', label: '☁️ Cloud & DevOps' },
  ];

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'Study Material', label: '📖 Study Material' },
    { id: 'Video Tutorial', label: '🎥 Video Masterclasses' },
    { id: 'Company Profile', label: '🏢 Company Case Studies' },
    { id: 'Marketing Material', label: '💼 Marketing Kits' },
  ];

  return (
    <section 
      id="study-materials-hub"
      style={{
        padding: '70px 24px 85px',
        background: 'linear-gradient(180deg, #f8fafc 0%, #edf6fd 50%, #f0f9ff 100%)',
        position: 'relative'
      }}
    >
      <div id="study-materials" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }} />
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#e0f2fe',
            border: '1px solid #bae6fd',
            color: '#0284c7',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '12px'
          }}>
            <Sparkles size={14} />
            <span>Database-Driven Learning Hub</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
            fontWeight: 900,
            color: '#0f172a',
            margin: '0 0 14px',
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            Internship Study Materials &amp; Tech Resources
          </h2>

          <p style={{
            fontSize: '1.02rem',
            color: '#475569',
            maxWidth: '750px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Explore production-grade study materials, video tutorials, company case studies, and enterprise blueprints for Python, Java, Cloud, and ERP systems directly from our database.
          </p>
        </div>

        {/* Free vs Paid Clarity Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: '1.5px solid #e2e8f0',
          borderRadius: '16px',
          padding: '16px 20px',
          marginBottom: '28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
        }}>
          {/* Free Tier Info */}
          <div style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: '#f1f5f9',
              color: '#64748b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Lock size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>Free Preview Track</span>
                <span style={{ fontSize: '0.68rem', background: '#f1f5f9', color: '#64748b', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Limited Preview</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px', lineHeight: 1.45 }}>
                • Introductory Chapter 1 syllabus primer only<br />
                • Basic syntax outlines &amp; official doc links<br />
                <span style={{ color: '#b45309', fontWeight: 600 }}>🔒 No video masterclasses, enterprise repos, or certification</span>
              </div>
            </div>
          </div>

          {/* Paid Course Info */}
          <div style={{
            background: 'linear-gradient(135deg, #faf5ff 0%, #f5f3ff 100%)',
            border: '1.5px solid #d8b4fe',
            borderRadius: '12px',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: '#9333ea',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(147, 51, 234, 0.25)'
            }}>
              <Sparkles size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#581c87', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>Paid Full Course Track</span>
                <span style={{ fontSize: '0.68rem', background: '#9333ea', color: '#ffffff', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Full Course</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#6b21a8', marginTop: '4px', lineHeight: 1.45 }}>
                • 100% Complete In-Depth Curriculum &amp; Architecture<br />
                • 15+ Hours HD Video Masterclasses &amp; Capstone Repos<br />
                <span style={{ color: '#15803d', fontWeight: 700 }}>✓ Senior Architect Mentorship &amp; ISO 9001:2015 Verified Certificate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '20px 24px',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.04)',
          marginBottom: '36px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* Search + Access Type Row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <form 
              onSubmit={handleSearchSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '6px 14px',
                flex: '1 1 320px',
                maxWidth: '480px'
              }}
            >
              <Search size={16} color="#64748b" />
              <input
                type="text"
                placeholder="Search Python, Java, Docker, Videos, Company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '0.88rem',
                  color: '#0f172a',
                  width: '100%'
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#0284c7',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Search
              </button>
            </form>

            {/* Access Toggle: All, Free, Paid */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f1f5f9', padding: '4px', borderRadius: '10px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveAccess('all')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '7px',
                  border: 'none',
                  background: activeAccess === 'all' ? '#ffffff' : 'transparent',
                  color: activeAccess === 'all' ? '#0f172a' : '#64748b',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  boxShadow: activeAccess === 'all' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
                }}
              >
                All Resources
              </button>
              <button
                onClick={() => setActiveAccess('free')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '7px',
                  border: 'none',
                  background: activeAccess === 'free' ? '#0284c7' : 'transparent',
                  color: activeAccess === 'free' ? '#ffffff' : '#64748b',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  boxShadow: activeAccess === 'free' ? '0 2px 6px rgba(2, 132, 199, 0.25)' : 'none'
                }}
              >
                Free Previews (Limited)
              </button>
              <button
                onClick={() => setActiveAccess('paid')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '7px',
                  border: 'none',
                  background: activeAccess === 'paid' ? '#9333ea' : 'transparent',
                  color: activeAccess === 'paid' ? '#ffffff' : '#64748b',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  boxShadow: activeAccess === 'paid' ? '0 2px 6px rgba(147, 51, 234, 0.25)' : 'none'
                }}
              >
                ⭐ Paid Masterclasses (Full)
              </button>
            </div>

            {/* Admin Import / Add Actions (Only visible when logged in as Admin, completely hidden for students) */}
            {isAdmin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setShowImportModal(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 3px 12px rgba(2, 132, 199, 0.28)',
                    transition: 'all 0.15s ease',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <UploadCloud size={16} />
                  <span>Admin: Import Materials (Excel / PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    fetchMaterials();
                    toast.success('Refreshed study materials from database!');
                  }}
                  title="Refresh Materials"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#f8fafc',
                    color: '#475569',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    width: '36px',
                    height: '36px',
                    cursor: 'pointer'
                  }}
                >
                  <RefreshCw size={15} />
                </button>
              </div>
            )}
          </div>

          {/* Technology Track Tabs */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {tracks.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTrack(t.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '8px',
                  border: activeTrack === t.id ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                  background: activeTrack === t.id ? '#e0f2fe' : '#ffffff',
                  color: activeTrack === t.id ? '#0369a1' : '#475569',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  border: 'none',
                  background: activeCategory === c.id ? '#0f172a' : '#f1f5f9',
                  color: activeCategory === c.id ? '#ffffff' : '#64748b',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Materials Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Loading materials from database...</div>
          </div>
        ) : materials.length === 0 ? (
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            border: '1.5px dashed #cbd5e1',
            padding: '50px 20px',
            textAlign: 'center',
            color: '#64748b'
          }}>
            <BookOpen size={36} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ margin: '0 0 6px', color: '#0f172a' }}>No materials match your filters</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>Try clearing your search query or selecting "All Technologies".</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: '24px'
          }}>
            {materials.map((mat) => {
              const isPaid = mat.access_type === 'paid';
              return (
                <motion.div
                  key={mat.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background: '#ffffff',
                    border: isPaid ? '1.5px solid #e9d5ff' : '1px solid #e2e8f0',
                    borderRadius: '18px',
                    padding: '24px',
                    boxShadow: isPaid ? '0 4px 18px -2px rgba(147, 51, 234, 0.08)' : '0 4px 16px -2px rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = isPaid ? '0 14px 30px -4px rgba(147, 51, 234, 0.18)' : '0 12px 28px -4px rgba(2, 132, 199, 0.12)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = isPaid ? '0 4px 18px -2px rgba(147, 51, 234, 0.08)' : '0 4px 16px -2px rgba(0, 0, 0, 0.04)';
                  }}
                >
                  <div>
                    {/* Top Row: Track, Category & Free/Paid Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <span style={{
                          background: isPaid ? '#f3e8ff' : '#e0f2fe',
                          color: isPaid ? '#7e22ce' : '#0369a1',
                          padding: '3px 9px',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 800
                        }}>
                          {mat.track}
                        </span>
                        <span style={{
                          background: '#f1f5f9',
                          color: '#475569',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 600
                        }}>
                          {mat.level}
                        </span>
                      </div>

                      <span style={{
                        background: isPaid ? 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)' : '#f8fafc',
                        color: isPaid ? '#7e22ce' : '#64748b',
                        border: `1px solid ${isPaid ? '#c084fc' : '#cbd5e1'}`,
                        padding: '3px 10px',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        {isPaid ? '⭐ Paid Masterclass' : '🔒 Free Preview Only'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.14rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      lineHeight: 1.35,
                      margin: '0 0 8px'
                    }}>
                      {mat.title}
                    </h3>

                    {/* Company / Provider */}
                    {mat.company_name && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b', marginBottom: '10px' }}>
                        <Building2 size={13} color="#0284c7" />
                        <span>{mat.company_name}</span>
                      </div>
                    )}

                    {/* Short Description */}
                    <p style={{
                      fontSize: '0.88rem',
                      color: '#475569',
                      lineHeight: 1.55,
                      margin: '0 0 12px'
                    }}>
                      {mat.short_description}
                    </p>

                    {/* Free vs Paid Access Level Notice */}
                    {isPaid ? (
                      <div style={{
                        background: '#faf5ff',
                        border: '1px solid #e9d5ff',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        fontSize: '0.75rem',
                        color: '#7e22ce',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '14px',
                        fontWeight: 700
                      }}>
                        <Sparkles size={14} color="#9333ea" />
                        <span>Paid Course: 100% Full Curriculum, Video Masterclasses &amp; Repo Access</span>
                      </div>
                    ) : (
                      <div style={{
                        background: '#fffbeb',
                        border: '1px solid #fde68a',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        fontSize: '0.75rem',
                        color: '#92400e',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '14px',
                        fontWeight: 600
                      }}>
                        <Lock size={13} color="#d97706" />
                        <span>Chapter 1 Preview Only. Complete modules are in the Paid Course.</span>
                      </div>
                    )}

                    {/* Tags */}
                    {mat.tags && Array.isArray(mat.tags) && mat.tags.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                        {mat.tags.map((tg, i) => (
                          <span key={i} style={{
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            color: '#64748b',
                            fontSize: '0.72rem',
                            padding: '2px 8px',
                            borderRadius: '4px'
                          }}>
                            #{tg}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Actions */}
                  <div style={{
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#64748b' }}>
                      <Clock size={13} />
                      <span>{mat.duration || 'Self-Paced'}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setSelectedMaterial(mat)}
                        style={{
                          padding: '7px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          background: '#ffffff',
                          color: '#334155',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <Eye size={13} />
                        {isPaid ? 'View Syllabus' : 'Read Preview'}
                      </button>

                      {isPaid ? (
                        <a
                          href="#enroll"
                          style={{
                            padding: '7px 14px',
                            borderRadius: '8px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                            color: '#ffffff',
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            boxShadow: '0 2px 8px rgba(147, 51, 234, 0.3)'
                          }}
                        >
                          <Sparkles size={13} />
                          <span>Enroll to Access</span>
                        </a>
                      ) : mat.resource_url ? (
                        <a
                          href={mat.resource_url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: '7px 14px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            background: '#f8fafc',
                            color: '#475569',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px'
                          }}
                        >
                          {String(mat.resource_url).toLowerCase().includes('.pdf') || (mat.duration && String(mat.duration).toLowerCase().includes('pdf')) ? (
                            <>
                              <FileText size={13} color="#dc2626" />
                              <span>Read / Download PDF</span>
                            </>
                          ) : String(mat.category).toLowerCase().includes('video') ? (
                            <>
                              <Play size={13} color="#0284c7" />
                              <span>Watch Video</span>
                            </>
                          ) : (
                            <>
                              <ExternalLink size={13} />
                              <span>Docs Primer</span>
                            </>
                          )}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Detailed Description Modal */}
      <AnimatePresence>
        {selectedMaterial && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.7)',
              backdropFilter: 'blur(5px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setSelectedMaterial(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                maxWidth: '680px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '32px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setSelectedMaterial(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748b'
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <span style={{
                  background: '#e0f2fe',
                  color: '#0369a1',
                  padding: '3px 10px',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: 800
                }}>
                  {selectedMaterial.track}
                </span>
                <span style={{
                  background: selectedMaterial.access_type === 'paid' ? '#f3e8ff' : '#fffbeb',
                  color: selectedMaterial.access_type === 'paid' ? '#7e22ce' : '#b45309',
                  border: `1px solid ${selectedMaterial.access_type === 'paid' ? '#d8b4fe' : '#fde68a'}`,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  fontWeight: 800
                }}>
                  {selectedMaterial.access_type === 'paid' ? '⭐ Paid Masterclass' : '🔒 Free Preview Only'}
                </span>
              </div>

              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', margin: '0 0 10px', lineHeight: 1.3 }}>
                {selectedMaterial.title}
              </h3>

              {selectedMaterial.company_name && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', color: '#64748b', marginBottom: '18px' }}>
                  <Building2 size={16} color="#0284c7" />
                  <span>Provided by <strong>{selectedMaterial.company_name}</strong></span>
                </div>
              )}

              {/* Free vs Paid Guard Banner */}
              {selectedMaterial.access_type === 'paid' ? (
                <div style={{
                  background: '#f5f3ff',
                  border: '1.5px solid #ddd6fe',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7c3aed', fontWeight: 800, fontSize: '0.9rem', marginBottom: '6px' }}>
                    <Sparkles size={16} /> ⭐ Exclusive Fast-Track Pro Course (Complete Syllabus)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: '#5b21b6', lineHeight: 1.55 }}>
                    Includes 100% unrestricted access to video masterclasses, commercial repository access, senior architect PR reviews, capstone deliverables, and ISO 9001:2015 verified certificate.
                  </p>
                  <div style={{ marginTop: '12px' }}>
                    <a
                      href="#enroll"
                      onClick={() => setSelectedMaterial(null)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 18px',
                        borderRadius: '8px',
                        background: '#7c3aed',
                        color: '#ffffff',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        boxShadow: '0 2px 8px rgba(124, 58, 237, 0.3)'
                      }}
                    >
                      <span>Enroll in Paid Course to Access Full Content →</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div style={{
                  background: '#fffbeb',
                  border: '1.5px solid #fde68a',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b45309', fontWeight: 800, fontSize: '0.9rem', marginBottom: '6px' }}>
                    <Lock size={16} /> Free Community Version — Limited Content Preview
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: '#78350f', lineHeight: 1.55 }}>
                    This free tier includes only the introductory overview shown below. Advanced deep dive modules, complete video tutorials, multi-company ERP codebases, and mentor evaluations are reserved for students in the <strong>Paid Course</strong>.
                  </p>

                  {/* List of Locked Features for Free Users */}
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid #fde68a',
                    borderRadius: '8px',
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '0.78rem',
                    color: '#92400e',
                    marginBottom: '14px'
                  }}>
                    <div style={{ fontWeight: 800, color: '#b45309', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.04em' }}>
                      🔒 Locked in Free (Available in Paid Course):
                    </div>
                    <div>🔒 Module 2 &amp; Beyond: In-depth Enterprise Architecture &amp; Schemas</div>
                    <div>🔒 15+ Hours HD Video Masterclasses &amp; Live Sprint Recordings</div>
                    <div>🔒 Full GitHub Source Code Repositories &amp; Capstone Blueprints</div>
                    <div>🔒 Senior Software Architect PR Code Reviews &amp; 1-on-1 Mentorship</div>
                    <div>🔒 ISO 9001:2015 Verified Certificate with Tamper-proof QR Code</div>
                  </div>

                  <div>
                    <a
                      href="#enroll"
                      onClick={() => setSelectedMaterial(null)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '9px 20px',
                        borderRadius: '8px',
                        background: '#d97706',
                        color: '#ffffff',
                        fontSize: '0.84rem',
                        fontWeight: 800,
                        textDecoration: 'none',
                        boxShadow: '0 2px 8px rgba(217, 119, 6, 0.3)'
                      }}
                    >
                      Unlock Full Course &amp; Video Lectures (Enroll in Paid Track) →
                    </a>
                  </div>
                </div>
              )}

              <div style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '16px 20px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', marginBottom: '6px' }}>
                  {selectedMaterial.access_type === 'paid' ? 'Full Curriculum & Architectural Overview' : 'Chapter 1 Starter Overview (Free Preview)'}
                </div>
                <p style={{ margin: 0, color: '#334155', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {selectedMaterial.detailed_description || selectedMaterial.short_description}
                </p>
              </div>

              {selectedMaterial.tags && Array.isArray(selectedMaterial.tags) && (
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>
                    Technologies Covered:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedMaterial.tags.map((tg, i) => (
                      <span key={i} style={{
                        background: '#e0f2fe',
                        color: '#0284c7',
                        fontSize: '0.78rem',
                        padding: '3px 10px',
                        borderRadius: '6px',
                        fontWeight: 600
                      }}>
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #e2e8f0', paddingTop: '18px' }}>
                <button
                  onClick={() => setSelectedMaterial(null)}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#334155',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
                {selectedMaterial.access_type === 'paid' ? (
                  <a
                    href="#enroll"
                    onClick={() => setSelectedMaterial(null)}
                    style={{
                      padding: '9px 20px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                      color: '#ffffff',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>Enroll to Unlock Full Access</span>
                    <ArrowRight size={15} />
                  </a>
                ) : selectedMaterial.resource_url ? (
                  <a
                    href={selectedMaterial.resource_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: '9px 20px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      background: '#f8fafc',
                      color: '#334155',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    {String(selectedMaterial.resource_url).toLowerCase().includes('.pdf') ? (
                      <>
                        <Download size={15} color="#dc2626" />
                        <span>Download / View PDF File</span>
                      </>
                    ) : String(selectedMaterial.category).toLowerCase().includes('video') ? (
                      <>
                        <Play size={15} color="#0284c7" />
                        <span>Watch Video Session</span>
                      </>
                    ) : (
                      <>
                        <span>Open Docs Primer</span>
                        <ExternalLink size={15} />
                      </>
                    )}
                  </a>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── 📥 MODAL: Import & Upload Study Materials (Excel / PDF / Manual) ─── */}
      <AnimatePresence>
        {showImportModal && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.75)',
              backdropFilter: 'blur(6px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setShowImportModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#ffffff',
                borderRadius: '22px',
                maxWidth: '860px',
                width: '100%',
                maxHeight: '92vh',
                overflowY: 'auto',
                boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.35)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Modal Header Bar */}
              <div style={{
                padding: '22px 28px',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
                borderTopLeftRadius: '22px',
                borderTopRightRadius: '22px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                  }}>
                    <UploadCloud size={22} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#0f172a' }}>
                      Import &amp; Add Study Materials
                    </h3>
                    <p style={{ margin: '3px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                      Upload bulk syllabus from Excel (.xlsx / .csv) or upload direct PDF notes and documents
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  style={{
                    background: '#f1f5f9',
                    border: 'none',
                    borderRadius: '50%',
                    width: '34px',
                    height: '34px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#64748b'
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Mode Switcher Tabs */}
              <div style={{
                display: 'flex',
                borderBottom: '1px solid #e2e8f0',
                background: '#f8fafc',
                padding: '0 28px'
              }}>
                {[
                  { id: 'excel', label: '📊 Import from Excel / CSV', icon: FileSpreadsheet },
                  { id: 'pdf', label: '📄 Upload PDF Document', icon: FileText },
                  { id: 'manual', label: '✍️ Quick Manual Entry', icon: PlusCircle },
                ].map(tab => {
                  const Icon = tab.icon;
                  const isActive = importTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setImportTab(tab.id)}
                      style={{
                        padding: '14px 18px',
                        border: 'none',
                        borderBottom: isActive ? '2.5px solid #0284c7' : '2.5px solid transparent',
                        background: 'transparent',
                        color: isActive ? '#0284c7' : '#64748b',
                        fontWeight: isActive ? 800 : 600,
                        fontSize: '0.86rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <Icon size={16} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Modal Body Content */}
              <div style={{ padding: '28px' }}>

                {/* ──────────────── TAB 1: EXCEL / CSV IMPORT ──────────────── */}
                {importTab === 'excel' && (
                  <div>
                    {/* Guidance Alert + Template Download */}
                    <div style={{
                      background: '#f0f9ff',
                      border: '1px solid #bae6fd',
                      borderRadius: '12px',
                      padding: '16px 20px',
                      marginBottom: '22px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '14px'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0369a1', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckCircle2 size={16} />
                          <span>Bulk Import Multiple Topics at Once</span>
                        </div>
                        <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#0284c7', maxWidth: '520px', lineHeight: 1.45 }}>
                          Upload an Excel (.xlsx / .xls) or .csv file. Columns supported: <code>title</code>, <code>track</code>, <code>category</code>, <code>level</code>, <code>access_type</code>, <code>duration</code>, <code>resource_url</code>, <code>short_description</code>, <code>tags</code>.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleDownloadSampleTemplate}
                        style={{
                          background: '#ffffff',
                          color: '#0284c7',
                          border: '1.5px solid #0284c7',
                          borderRadius: '8px',
                          padding: '8px 14px',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 6px rgba(2, 132, 199, 0.12)'
                        }}
                      >
                        <Download size={14} />
                        <span>Download Sample Excel Template</span>
                      </button>
                    </div>

                    {/* Drag & Drop File Input */}
                    <input
                      type="file"
                      ref={excelInputRef}
                      accept=".xlsx,.xls,.csv"
                      onChange={handleExcelFileChange}
                      style={{ display: 'none' }}
                    />

                    <div
                      onClick={() => excelInputRef.current?.click()}
                      style={{
                        border: '2px dashed #93c5fd',
                        borderRadius: '16px',
                        background: '#f8fafc',
                        padding: '36px 20px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        marginBottom: '20px'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f0f9ff'}
                      onMouseLeave={e => e.currentTarget.style.background = '#f8fafc'}
                    >
                      <div style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '50%',
                        background: '#e0f2fe',
                        color: '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 14px'
                      }}>
                        <FileSpreadsheet size={28} />
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                        {excelFile ? excelFile.name : 'Click to Browse or Drag & Drop Excel / CSV File'}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Supports Microsoft Excel (.xlsx, .xls) and Comma-Separated Values (.csv)
                      </div>
                    </div>

                    {/* Live Preview Table */}
                    {excelPreviewData.length > 0 && (
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '12px', fontSize: '0.74rem' }}>
                              ✓ {excelPreviewData.length} Items Detected
                            </span>
                            <span>Preview parsed rows before importing:</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setExcelFile(null);
                              setExcelPreviewData([]);
                            }}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#dc2626',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Trash2 size={13} />
                            <span>Clear File</span>
                          </button>
                        </div>

                        {/* Table */}
                        <div style={{
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          overflowX: 'auto',
                          maxHeight: '260px',
                          marginBottom: '20px'
                        }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
                            <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
                              <tr>
                                <th style={{ padding: '8px 12px' }}>#</th>
                                <th style={{ padding: '8px 12px' }}>Title</th>
                                <th style={{ padding: '8px 12px' }}>Track</th>
                                <th style={{ padding: '8px 12px' }}>Category</th>
                                <th style={{ padding: '8px 12px' }}>Plan</th>
                                <th style={{ padding: '8px 12px' }}>Level</th>
                                <th style={{ padding: '8px 12px' }}>Duration</th>
                              </tr>
                            </thead>
                            <tbody>
                              {excelPreviewData.map((row, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                  <td style={{ padding: '8px 12px', color: '#94a3b8' }}>{idx + 1}</td>
                                  <td style={{ padding: '8px 12px', fontWeight: 700, color: '#0f172a' }}>{row.title}</td>
                                  <td style={{ padding: '8px 12px', color: '#0369a1' }}>{row.track}</td>
                                  <td style={{ padding: '8px 12px', color: '#64748b' }}>{row.category}</td>
                                  <td style={{ padding: '8px 12px' }}>
                                    <span style={{
                                      background: row.access_type === 'paid' ? '#f3e8ff' : '#f0fdf4',
                                      color: row.access_type === 'paid' ? '#7e22ce' : '#15803d',
                                      padding: '2px 6px',
                                      borderRadius: '4px',
                                      fontSize: '0.72rem',
                                      fontWeight: 800,
                                      textTransform: 'uppercase'
                                    }}>
                                      {row.access_type}
                                    </span>
                                  </td>
                                  <td style={{ padding: '8px 12px', color: '#64748b' }}>{row.level}</td>
                                  <td style={{ padding: '8px 12px', color: '#64748b' }}>{row.duration}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Import CTA */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                          <button
                            type="button"
                            onClick={() => setShowImportModal(false)}
                            style={{
                              padding: '10px 18px',
                              borderRadius: '8px',
                              border: '1px solid #cbd5e1',
                              background: '#ffffff',
                              color: '#475569',
                              fontSize: '0.86rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleConfirmImport}
                            disabled={isImporting}
                            style={{
                              padding: '10px 24px',
                              borderRadius: '8px',
                              border: 'none',
                              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                              color: '#ffffff',
                              fontSize: '0.88rem',
                              fontWeight: 800,
                              cursor: isImporting ? 'not-allowed' : 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)'
                            }}
                          >
                            {isImporting ? (
                              <>
                                <RefreshCw size={16} className="animate-spin" />
                                <span>Importing to Database...</span>
                              </>
                            ) : (
                              <>
                                <Check size={16} />
                                <span>Confirm &amp; Import All {excelPreviewData.length} Items</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ──────────────── TAB 2: DIRECT PDF UPLOAD ──────────────── */}
                {importTab === 'pdf' && (
                  <form onSubmit={handlePdfUploadSubmit}>
                    <input
                      type="file"
                      ref={pdfInputRef}
                      accept=".pdf"
                      onChange={handlePdfFileChange}
                      style={{ display: 'none' }}
                    />

                    {/* PDF Dropzone */}
                    <div
                      onClick={() => pdfInputRef.current?.click()}
                      style={{
                        border: '2px dashed #f87171',
                        borderRadius: '16px',
                        background: '#fef2f2',
                        padding: '30px 20px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        marginBottom: '20px'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                      onMouseLeave={e => e.currentTarget.style.background = '#fef2f2'}
                    >
                      <div style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        background: '#fee2e2',
                        color: '#dc2626',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px'
                      }}>
                        <FileText size={26} />
                      </div>
                      <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#991b1b', marginBottom: '4px' }}>
                        {pdfFile ? (
                          <span>✓ Selected: <strong>{pdfFile.name}</strong> ({(pdfFile.size / (1024 * 1024)).toFixed(2)} MB)</span>
                        ) : (
                          'Click to Select or Drag & Drop PDF Study Material / Book'
                        )}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#b91c1c' }}>
                        File will be securely uploaded to the HiSoft public cloud document storage
                      </div>
                    </div>

                    {/* PDF Fields Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Material Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={pdfForm.title}
                          onChange={e => setPdfForm({ ...pdfForm, title: e.target.value })}
                          placeholder="e.g. Python Advanced OOP & Dataclasses Guide"
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Technology Track *
                        </label>
                        <select
                          value={pdfForm.track}
                          onChange={e => setPdfForm({ ...pdfForm, track: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            background: '#ffffff',
                            boxSizing: 'border-box'
                          }}
                        >
                          <option value="Full-Stack Web & ERP">🌐 Full-Stack Web &amp; ERP Engineering</option>
                          <option value="Python">🐍 Python &amp; Data Systems</option>
                          <option value="Java">☕ Java &amp; Spring Boot</option>
                          <option value="Cloud & DevOps">☁️ Cloud, Docker &amp; DevOps</option>
                          <option value="AI & Machine Learning">🤖 AI, Machine Learning &amp; Computer Vision</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Access Level *
                        </label>
                        <select
                          value={pdfForm.access_type}
                          onChange={e => setPdfForm({ ...pdfForm, access_type: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            background: '#ffffff',
                            boxSizing: 'border-box'
                          }}
                        >
                          <option value="free">🔒 Free Community Preview (Starter)</option>
                          <option value="paid">⭐ Paid Full Course (Verified Interns)</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Difficulty Level
                        </label>
                        <select
                          value={pdfForm.level}
                          onChange={e => setPdfForm({ ...pdfForm, level: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            background: '#ffffff',
                            boxSizing: 'border-box'
                          }}
                        >
                          <option value="Beginner">Beginner (Foundations)</option>
                          <option value="Intermediate">Intermediate (Enterprise)</option>
                          <option value="Advanced">Advanced (Production / Architecture)</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Duration / Pages
                        </label>
                        <input
                          type="text"
                          value={pdfForm.duration}
                          onChange={e => setPdfForm({ ...pdfForm, duration: e.target.value })}
                          placeholder="e.g. 24 Pages • 3.2 MB PDF"
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Tags (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={pdfForm.tags}
                          onChange={e => setPdfForm({ ...pdfForm, tags: e.target.value })}
                          placeholder="e.g. Python, OOP, Classes, Backend"
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            fontSize: '0.86rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '18px' }}>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                        Short Synopsis / Overview
                      </label>
                      <textarea
                        rows={2}
                        value={pdfForm.short_description}
                        onChange={e => setPdfForm({ ...pdfForm, short_description: e.target.value })}
                        placeholder="Brief summary of what this PDF covers for interns..."
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.86rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'inherit'
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        type="button"
                        onClick={() => setShowImportModal(false)}
                        style={{
                          padding: '10px 18px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          background: '#ffffff',
                          color: '#475569',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isUploadingPdf || !pdfFile}
                        style={{
                          padding: '10px 24px',
                          borderRadius: '8px',
                          border: 'none',
                          background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                          color: '#ffffff',
                          fontSize: '0.88rem',
                          fontWeight: 800,
                          cursor: isUploadingPdf || !pdfFile ? 'not-allowed' : 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)'
                        }}
                      >
                        {isUploadingPdf ? (
                          <>
                            <RefreshCw size={16} className="animate-spin" />
                            <span>Uploading PDF Document...</span>
                          </>
                        ) : (
                          <>
                            <FileText size={16} />
                            <span>Upload PDF to Library</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* ──────────────── TAB 3: QUICK MANUAL ENTRY ──────────────── */}
                {importTab === 'manual' && (
                  <form onSubmit={handleManualSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Topic Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={manualForm.title}
                          onChange={e => setManualForm({ ...manualForm, title: e.target.value })}
                          placeholder="e.g. Masterclass on JWT Multi-Tenant Authentication"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Track *
                        </label>
                        <select
                          value={manualForm.track}
                          onChange={e => setManualForm({ ...manualForm, track: e.target.value })}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', background: '#fff', boxSizing: 'border-box' }}
                        >
                          <option value="Full-Stack Web & ERP">Full-Stack Web &amp; ERP</option>
                          <option value="Python">Python &amp; AI</option>
                          <option value="Java">Java &amp; Spring Boot</option>
                          <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Category *
                        </label>
                        <select
                          value={manualForm.category}
                          onChange={e => setManualForm({ ...manualForm, category: e.target.value })}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', background: '#fff', boxSizing: 'border-box' }}
                        >
                          <option value="Study Material">Study Material (Notes/PDF)</option>
                          <option value="Video Tutorial">Video Tutorial (Masterclass)</option>
                          <option value="Company Profile">Company Case Study</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Access Plan *
                        </label>
                        <select
                          value={manualForm.access_type}
                          onChange={e => setManualForm({ ...manualForm, access_type: e.target.value })}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', background: '#fff', boxSizing: 'border-box' }}
                        >
                          <option value="free">Free Preview</option>
                          <option value="paid">Paid Masterclass</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Resource URL (Video/Docs/Git Link)
                        </label>
                        <input
                          type="url"
                          value={manualForm.resource_url}
                          onChange={e => setManualForm({ ...manualForm, resource_url: e.target.value })}
                          placeholder="https://youtube.com/watch?... or https://docs..."
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                          Duration / Pages
                        </label>
                        <input
                          type="text"
                          value={manualForm.duration}
                          onChange={e => setManualForm({ ...manualForm, duration: e.target.value })}
                          placeholder="e.g. 1.5 Hours or 12 Pages"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', boxSizing: 'border-box' }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '14px' }}>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '5px' }}>
                        Short Description
                      </label>
                      <textarea
                        rows={2}
                        value={manualForm.short_description}
                        onChange={e => setManualForm({ ...manualForm, short_description: e.target.value })}
                        placeholder="Brief summary of topic..."
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        type="button"
                        onClick={() => setShowImportModal(false)}
                        style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#475569', fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingManual}
                        style={{
                          padding: '10px 22px',
                          borderRadius: '8px',
                          border: 'none',
                          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          color: '#fff',
                          fontSize: '0.88rem',
                          fontWeight: 800,
                          cursor: isSavingManual ? 'not-allowed' : 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <PlusCircle size={16} />
                        <span>Save to Library</span>
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
