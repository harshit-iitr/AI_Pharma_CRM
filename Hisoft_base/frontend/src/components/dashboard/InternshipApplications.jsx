import React, { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, Search, Filter, Download, Mail, Phone, ExternalLink, 
  CheckCircle2, Clock, XCircle, Award, Eye, MessageSquare, RefreshCw,
  Calendar, Building2, User, BookOpen, AlertCircle, Copy, Sparkles, Plus, Play,
  FileText, Printer, Globe, Edit3, Save, Check, ShieldCheck, DollarSign, Layers,
  UploadCloud, FileSpreadsheet, Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

export default function InternshipApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [offerLetterStudent, setOfferLetterStudent] = useState(null);
  const [activeAdminTab, setActiveAdminTab] = useState('applications'); // 'applications' | 'materials' | 'cms'
  const [materials, setMaterials] = useState([]);
  const [loadingMaterials, setLoadingMaterials] = useState(false);
  const [showAddMaterialModal, setShowAddMaterialModal] = useState(false);
  const [isSavingMaterial, setIsSavingMaterial] = useState(false);

  // ─── Excel / PDF Import Modal State (Admin) ───
  const [showImportModal, setShowImportModal] = useState(false);
  const [importTab, setImportTab] = useState('excel'); // 'excel' | 'pdf'
  const [excelFile, setExcelFile] = useState(null);
  const [excelPreviewData, setExcelPreviewData] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const excelInputRef = useRef(null);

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

  const [materialForm, setMaterialForm] = useState({
    title: '',
    track: 'Python',
    category: 'Study Material',
    level: 'Beginner to Intermediate',
    access_type: 'free',
    duration: '4 Modules (12 Hours)',
    resource_url: '',
    short_description: '',
    detailed_description: '',
    company_name: 'Hyper InfoSoft Technologies'
  });

  // CMS Content Management State
  const [selectedCmsPage, setSelectedCmsPage] = useState('home');
  const [cmsContent, setCmsContent] = useState([]);
  const [loadingCms, setLoadingCms] = useState(false);
  const [isSavingCms, setIsSavingCms] = useState(false);

  const loadCmsContent = async (pageName = selectedCmsPage) => {
    setLoadingCms(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const res = await fetch(`${baseUrl}/dynamic-contents?page=${pageName}`);
      if (res.ok) {
        const json = await res.json();
        setCmsContent(Array.isArray(json) ? json : []);
      }
    } catch (err) {
      console.warn('Failed to load CMS content in admin:', err);
      toast.error('Could not load website CMS contents');
    } finally {
      setLoadingCms(false);
    }
  };

  const handleCmsFieldChange = (index, field, value) => {
    setCmsContent(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSaveCms = async () => {
    if (!cmsContent || cmsContent.length === 0) {
      toast.error('No content available to save');
      return;
    }
    setIsSavingCms(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const res = await fetch(`${baseUrl}/dynamic-contents/batch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ contents: cmsContent })
      });
      if (res.ok) {
        toast.success(`Saved all ${selectedCmsPage.toUpperCase()} page changes to database!`);
      } else {
        const errJson = await res.json();
        toast.error(errJson.message || 'Failed to update content');
      }
    } catch (err) {
      toast.error('Network error updating dynamic contents');
    } finally {
      setIsSavingCms(false);
    }
  };

  const loadMaterials = async () => {
    setLoadingMaterials(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const res = await fetch(`${baseUrl}/internship/materials`);
      if (res.ok) {
        const json = await res.json();
        setMaterials(json.data || []);
      }
    } catch (err) {
      console.warn('Failed to load materials in admin:', err);
    } finally {
      setLoadingMaterials(false);
    }
  };

  const handleSaveMaterial = async (e) => {
    e.preventDefault();
    if (!materialForm.title.trim()) {
      toast.error('Material title is required');
      return;
    }
    setIsSavingMaterial(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const token = localStorage.getItem('access_token');
      const res = await fetch(`${baseUrl}/internship/materials`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(materialForm)
      });
      if (res.ok) {
        toast.success('Study Material saved to database!');
        setShowAddMaterialModal(false);
        setMaterialForm({
          title: '',
          track: 'Python',
          category: 'Study Material',
          level: 'Beginner to Intermediate',
          access_type: 'free',
          duration: '4 Modules (12 Hours)',
          resource_url: '',
          short_description: '',
          detailed_description: '',
          company_name: 'Hyper InfoSoft Technologies'
        });
        loadMaterials();
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to save material to database');
      }
    } catch (err) {
      toast.error('Network error saving material');
    } finally {
      setIsSavingMaterial(false);
    }
  };

  // ─── Excel / CSV File Parsing (Admin) ───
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
          const shortDesc = getVal('short_description', 'description', 'summary') || `Technical syllabus for ${title}.`;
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
        toast.error('Could not parse spreadsheet file.');
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleConfirmImport = async () => {
    if (!excelPreviewData || excelPreviewData.length === 0) {
      toast.error('No materials to import.');
      return;
    }

    setIsImporting(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const token = localStorage.getItem('access_token');
      const res = await fetch(`${baseUrl}/internship/materials/import`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ materials: excelPreviewData })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || `Imported ${excelPreviewData.length} materials into database!`);
        setShowImportModal(false);
        setExcelFile(null);
        setExcelPreviewData([]);
        loadMaterials();
      } else {
        toast.error(data.message || 'Import failed on server.');
      }
    } catch (err) {
      toast.error('Connection error during import: ' + err.message);
    } finally {
      setIsImporting(false);
    }
  };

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
      toast.error('Please choose a PDF file.');
      return;
    }
    if (!pdfForm.title.trim()) {
      toast.error('Please enter a title.');
      return;
    }

    setIsUploadingPdf(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const token = localStorage.getItem('access_token');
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
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || 'PDF uploaded and saved to study materials!');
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
        loadMaterials();
      } else {
        toast.error(data.message || 'PDF upload failed.');
      }
    } catch (err) {
      toast.error('Failed to upload PDF: ' + err.message);
    } finally {
      setIsUploadingPdf(false);
    }
  };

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
    toast.success('Sample Excel template downloaded!');
  };

  useEffect(() => {
    if (activeAdminTab === 'materials') {
      loadMaterials();
    } else if (activeAdminTab === 'cms') {
      loadCmsContent(selectedCmsPage);
    }
  }, [activeAdminTab, selectedCmsPage]);

  const handleCopyStudent = (app) => {
    const text = `--- STUDENT INTERNSHIP REGISTRATION ---
Name: ${app.fullName || app.name || 'N/A'}
Phone / WhatsApp: ${app.phone || 'N/A'}
Email: ${app.email || 'N/A'}
College / University: ${app.college || 'N/A'}
Degree: ${app.degree || 'N/A'}
Track: ${app.track || 'N/A'}
Duration: ${app.duration || 'N/A'}
Learning Mode: ${app.mode || 'Online'}
Plan Type: ${(app.internshipType || 'Free').toUpperCase()}
Payment Status: ${app.paymentStatus || 'Free'}
Application Status: ${app.status || 'Under Review'}
Enrollment ID: ${app.enrollmentId || app.id || 'N/A'}
Provisional Cert ID: ${app.previewCertId || 'N/A'}
Portfolio / GitHub: ${app.portfolioUrl || 'N/A'}
Statement: ${app.statement || 'N/A'}
Applied Date: ${new Date(app.createdAt || app.created_at || Date.now()).toLocaleString('en-IN')}`;

    navigator.clipboard.writeText(text);
    toast.success(`Copied details for ${app.fullName || app.name || 'Student'}!`);
  };

  const handleExportCSV = () => {
    if (!filteredApps || filteredApps.length === 0) {
      toast.error('No student applications found to export');
      return;
    }
    const headers = [
      'Enrollment ID',
      'Provisional Cert ID',
      'Student Full Name',
      'Email',
      'Phone / WhatsApp',
      'College / University',
      'Degree Program',
      'Internship Track',
      'Duration',
      'Learning Mode',
      'Plan Type',
      'Payment Status',
      'Application Status',
      'Applied Date',
      'Portfolio / GitHub'
    ];

    const rows = filteredApps.map(a => [
      `"${a.enrollmentId || a.id || ''}"`,
      `"${a.previewCertId || ''}"`,
      `"${(a.fullName || a.name || '').replace(/"/g, '""')}"`,
      `"${a.email || ''}"`,
      `"${a.phone || ''}"`,
      `"${(a.college || '').replace(/"/g, '""')}"`,
      `"${(a.degree || '').replace(/"/g, '""')}"`,
      `"${(a.track || '').replace(/"/g, '""')}"`,
      `"${a.duration || ''}"`,
      `"${a.mode || 'Online'}"`,
      `"${a.internshipType || 'Free'}"`,
      `"${a.paymentStatus || 'Free'}"`,
      `"${a.status || 'applied'}"`,
      `"${new Date(a.createdAt || a.created_at || Date.now()).toLocaleDateString('en-IN')}"`,
      `"${a.portfolioUrl || a.github || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `HiSoft_Internship_Applications_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${filteredApps.length} student records to Excel/CSV!`);
  };

  const handlePrintOfferLetter = (student) => {
    const sName = student.fullName || student.name || 'Candidate';
    const sCollege = student.college || 'Engineering Institute of Technology';
    const sDegree = student.degree || 'B.Tech / BCA / MCA - Computer Science';
    const sTrack = student.track || 'Full-Stack Web & ERP Engineering';
    const sDuration = student.duration || '8 Weeks (2 Months)';
    const sEnrollId = student.enrollmentId || student.id || 'HIS-ENR-2026-AUTO';
    const sDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    const printWindow = window.open('', '_blank', 'width=950,height=800');
    if (!printWindow) {
      toast.error('Pop-up blocked. Please allow pop-ups to print offer letter.');
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Internship Offer Letter - ${sName} - Hyper InfoSoft</title>
        <style>
          @page { size: A4 portrait; margin: 18mm 16mm; }
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; line-height: 1.6; margin: 0; padding: 20px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px double #0284c7; padding-bottom: 14px; margin-bottom: 22px; }
          .brand-title { font-size: 22px; font-weight: 900; color: #0369a1; text-transform: uppercase; letter-spacing: 0.5px; }
          .brand-sub { font-size: 11px; color: #64748b; font-weight: 600; margin-top: 3px; }
          .iso-badge { border: 1.5px solid #0284c7; background: #f0f9ff; color: #0369a1; font-size: 10px; font-weight: 800; padding: 6px 12px; border-radius: 6px; text-align: right; }
          .ref-row { display: flex; justify-content: space-between; font-size: 12px; color: #475569; font-weight: 600; margin-bottom: 16px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
          .doc-heading { text-align: center; font-size: 16px; font-weight: 900; color: #0f172a; text-decoration: underline; margin: 18px 0; text-transform: uppercase; letter-spacing: 0.05em; }
          .table-box { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px; }
          .table-box th, .table-box td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
          .table-box th { background: #f8fafc; font-weight: 700; width: 34%; }
          .signatures { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
          .stamp { border: 2.5px dashed #0284c7; border-radius: 50%; width: 110px; height: 110px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #0284c7; transform: rotate(-5deg); background: #f0f9ff; }
          .sig-font { font-family: 'Brush Script MT', cursive, sans-serif; font-size: 26px; color: #0369a1; font-weight: 700; margin: 10px 0 4px; }
          .footer-note { font-size: 10px; color: #94a3b8; text-align: center; margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 8px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand-title">HYPER INFOSOFT TECHNOLOGIES PVT. LTD.</div>
            <div class="brand-sub">Enterprise ERP Solutions • Cloud Infrastructure • Industrial Tech Academy</div>
            <div class="brand-sub">CIN: U72200MP2012PTC028412 • Reg. Office: Bhopal / Indore, Madhya Pradesh, India</div>
          </div>
          <div class="iso-badge">
            ★ ISO 9001:2015 CERTIFIED ★<br>MSME RECOGNIZED CORP
          </div>
        </div>

        <div class="ref-row">
          <div><strong>Ref:</strong> HIS/ACAD/2026/OFFER-${sEnrollId.replace(/[^0-9]/g, '')}</div>
          <div><strong>Date:</strong> ${sDate}</div>
        </div>

        <div style="font-size: 13px; line-height: 1.6;">
          <strong>To,</strong><br>
          <strong>${sName}</strong><br>
          ${sDegree}<br>
          ${sCollege}<br>
          Candidate Contact: ${student.phone || 'Provided via Portal'}<br>
        </div>

        <div class="doc-heading">OFFICIAL INTERNSHIP OFFER &amp; ONBOARDING CONFIRMATION LETTER</div>

        <p style="font-size: 13px; margin: 12px 0;">
          Dear <strong>${sName}</strong>,
        </p>

        <p style="font-size: 13px; margin: 12px 0;">
          We are pleased to inform you that following the review of your academic background and enrollment at <strong>Hyper InfoSoft Tech Academy</strong>, you have been selected for the <strong>Industry Software Internship Program</strong> for the 2026 Academic Cohort.
        </p>

        <table class="table-box">
          <tr><th>Candidate Full Name</th><td>${sName}</td></tr>
          <tr><th>College / University</th><td>${sCollege}</td></tr>
          <tr><th>Degree / Specialization</th><td>${sDegree}</td></tr>
          <tr><th>Assigned Engineering Track</th><td>${sTrack}</td></tr>
          <tr><th>Tenure &amp; Duration</th><td>${sDuration}</td></tr>
          <tr><th>Learning &amp; Project Mode</th><td>${student.mode || 'Online (Cloud Workspace + Live Sprints)'}</td></tr>
          <tr><th>Unique Enrollment ID</th><td>${sEnrollId}</td></tr>
          <tr><th>Completion Credential</th><td>Official ISO 9001:2015 Verified Certificate + Academic Synopsis + LOR</td></tr>
        </table>

        <p style="font-size: 13px; margin: 12px 0;">
          During your internship duration, you will work on live commercial ERP modules and software deliverables under the supervision of senior engineers. Regular sprint progress will be logged to assist your college project viva and final semester evaluation.
        </p>

        <p style="font-size: 13px; margin: 12px 0;">
          We congratulate you on your selection and look forward to mentoring you into a high-caliber production software engineer.
        </p>

        <div class="signatures">
          <div>
            <div style="font-size: 12px; font-weight: 800; color: #0f172a;">For Hyper InfoSoft Technologies Pvt. Ltd.</div>
            <div class="sig-font">Alok S. Verma</div>
            <div style="font-size: 12px; font-weight: 700; color: #334155;">Head of Engineering &amp; Academic Talent</div>
            <div style="font-size: 11px; color: #64748b;">Technical Directorate • HiSoft Tech Academy</div>
          </div>

          <div class="stamp">
            <div style="font-size: 8px; font-weight: 900;">HYPER INFOSOFT</div>
            <div style="font-size: 8px; font-weight: 800; color: #16a34a;">★ VERIFIED ★</div>
            <div style="font-size: 7px; font-weight: 700; color: #475569;">ISO 9001:2015</div>
            <div style="font-size: 7px; font-weight: 800;">TECH ACADEMY</div>
          </div>

          <div style="text-align: right;">
            <div style="height: 35px;"></div>
            <div style="border-top: 1px solid #94a3b8; width: 150px; margin-bottom: 4px;"></div>
            <div style="font-size: 12px; font-weight: 700;">Candidate Signature</div>
            <div style="font-size: 11px; color: #64748b;">Date of Acceptance</div>
          </div>
        </div>

        <div class="footer-note">
          Official computer-generated document issued by Hyper InfoSoft Technologies. Verify authenticity at https://hyperinfosoft.com/internship#verify
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  // Load applications from API + LocalStorage
  const loadApplications = async () => {
    setLoading(true);
    try {
      let combined = [];

      // 1. Try to fetch from backend API
      const token = localStorage.getItem('access_token');
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      
      try {
        let res = await fetch(`${baseUrl}/admin/internships`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
        if (!res.ok) {
          res = await fetch(`${baseUrl}/internship/enrollments`, {
            headers: { 'Accept': 'application/json' }
          });
        }
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) combined = [...data];
        }
      } catch (err) {
        try {
          const fallbackRes = await fetch(`${baseUrl}/internship/enrollments`, {
            headers: { 'Accept': 'application/json' }
          });
          if (fallbackRes.ok) {
            const data = await fallbackRes.json();
            if (Array.isArray(data)) combined = [...data];
          }
        } catch (e2) {
          console.warn('Backend enrollments fetch failed:', e2);
        }
      }

      // Also try /admin/inquiries if backend stores inquiries there
      try {
        const inqRes = await fetch(`${baseUrl}/admin/inquiries`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
        if (inqRes.ok) {
          const inqData = await inqRes.json();
          if (Array.isArray(inqData)) {
            const internInquiries = inqData.filter(i => 
              i.subject?.toLowerCase().includes('internship') || 
              i.type === 'internship' ||
              i.message?.toLowerCase().includes('track')
            ).map(i => ({
              id: `inq-${i.id}`,
              fullName: i.name,
              email: i.email,
              phone: i.phone || i.contact || 'N/A',
              track: i.track || (i.subject?.replace('Internship Application - ', '') || 'Full-Stack Web Development'),
              duration: i.duration || '3 Months',
              college: i.company || i.college || 'N/A',
              graduationYear: i.grad_year || '2025',
              status: i.status || 'applied',
              createdAt: i.created_at,
              notes: i.message,
              github: i.github || '',
              linkedin: i.linkedin || ''
            }));
            combined = [...combined, ...internInquiries];
          }
        }
      } catch (err) {
        // Backend inquiries optional
      }

      // 2. Combine with LocalStorage submissions (instant offline/demo fallback)
      const local = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
      if (local && local.length > 0) {
        // Merge without duplicates by email + track
        const existingKeys = new Set(combined.map(a => `${a.email}-${a.track}`));
        local.forEach(item => {
          if (!existingKeys.has(`${item.email}-${item.track}`)) {
            combined.unshift(item);
          }
        });
      }

      // 3. Fallback dummy data if completely empty so admin sees full UI experience
      if (combined.length === 0) {
        combined = [
          {
            id: 'demo-1',
            fullName: 'Rahul Sharma',
            email: 'rahul.sharma@example.com',
            phone: '+91 98765 43210',
            college: 'IIT Roorkee',
            graduationYear: '2026',
            track: 'Full-Stack Web Development (MERN / Next.js)',
            duration: '3 Months (Live Project + Mentorship)',
            status: 'shortlisted',
            createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
            notes: 'Looking for hands-on experience in building scalable web apps with React and Laravel.',
            github: 'https://github.com/rahul-sharma',
            linkedin: 'https://linkedin.com/in/rahul-sharma'
          },
          {
            id: 'demo-2',
            fullName: 'Priya Verma',
            email: 'priya.verma@example.com',
            phone: '+91 91234 56789',
            college: 'NIT Bhopal',
            graduationYear: '2025',
            track: 'AI & Data Science (PyTorch / LLMs)',
            duration: '6 Months (Industrial Research & Co-op)',
            status: 'enrolled',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            notes: 'Interested in Generative AI fine-tuning and enterprise RAG pipelines.',
            github: 'https://github.com/priya-v',
            linkedin: 'https://linkedin.com/in/priya-verma'
          },
          {
            id: 'demo-3',
            fullName: 'Aman Patel',
            email: 'aman.patel@example.com',
            phone: '+91 99887 76655',
            college: 'Gujarat Technological University',
            graduationYear: '2026',
            track: 'Cloud & DevOps Engineering (AWS / K8s)',
            duration: '3 Months (Live Project + Mentorship)',
            status: 'applied',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            notes: 'Completed Docker basics, seeking hands-on CI/CD pipeline automation.',
            github: 'https://github.com/aman-patel',
            linkedin: 'https://linkedin.com/in/aman-patel'
          }
        ];
      }

      setApplications(combined);
    } catch (err) {
      console.error('Failed to load applications:', err);
      toast.error('Could not load all applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
    
    // Also update in backend database
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const token = localStorage.getItem('access_token');
      await fetch(`${baseUrl}/internship/enrollments/${appId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn('Status update backend sync:', e);
    }

    // Also update in localStorage if present
    const local = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
    const updatedLocal = local.map(a => a.id === appId ? { ...a, status: newStatus } : a);
    localStorage.setItem('his_enrollments', JSON.stringify(updatedLocal));

    toast.success(`Application marked as ${newStatus.toUpperCase()}`);
    if (selectedApp && selectedApp.id === appId) {
      setSelectedApp(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleApprovePayment = async (appId) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, paymentStatus: 'paid', status: 'enrolled' } : a));

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const token = localStorage.getItem('access_token');
      await fetch(`${baseUrl}/internship/enrollments/${appId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'enrolled', paymentStatus: 'paid' })
      });
    } catch (e) {
      console.warn('Payment approval backend sync:', e);
    }

    const local = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
    const updatedLocal = local.map(a => a.id === appId ? { ...a, paymentStatus: 'paid', status: 'enrolled' } : a);
    localStorage.setItem('his_enrollments', JSON.stringify(updatedLocal));

    toast.success('Payment verified! Candidate activated for Fast-Track Pro.');
    if (selectedApp && selectedApp.id === appId) {
      setSelectedApp(prev => ({ ...prev, paymentStatus: 'paid', status: 'enrolled' }));
    }
  };

  // Filter logic
  const filteredApps = applications.filter(app => {
    const nameMatch = (app.fullName || app.name || '').toLowerCase().includes(searchQuery.toLowerCase());
    const emailMatch = (app.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    const phoneMatch = (app.phone || '').toLowerCase().includes(searchQuery.toLowerCase());
    const collegeMatch = (app.college || '').toLowerCase().includes(searchQuery.toLowerCase());
    const queryMatches = nameMatch || emailMatch || phoneMatch || collegeMatch;

    const trackMatches = trackFilter === 'all' || (app.track || '').toLowerCase().includes(trackFilter.toLowerCase());
    const statusMatches = statusFilter === 'all' || (app.status || 'applied').toLowerCase() === statusFilter.toLowerCase();

    return queryMatches && trackMatches && statusMatches;
  });

  // Metric counts
  const totalCount = applications.length;
  const pendingCount = applications.filter(a => (a.status || 'applied') === 'applied').length;
  const shortlistedCount = applications.filter(a => a.status === 'shortlisted').length;
  const enrolledCount = applications.filter(a => a.status === 'enrolled').length;

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: 'calc(100vh - 120px)' }}>
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px',
        background: '#ffffff',
        padding: '20px 24px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)'
          }}>
            <GraduationCap size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                Internship Applications Portal
              </h2>
              <span style={{
                background: '#e0f2fe',
                color: '#0284c7',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                border: '1px solid #bae6fd'
              }}>
                Live Sync
              </span>
            </div>
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
              Review student enrollments from the website, shortlist candidates, and connect directly via WhatsApp or Email.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={loadApplications}
            disabled={loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              background: '#fff',
              color: '#334155',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            onClick={handleExportCSV}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 16px',
              borderRadius: '8px',
              border: 'none',
              background: '#0284c7',
              color: '#fff',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(2, 132, 199, 0.3)'
            }}
          >
            <Download size={15} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Sub-Tabs: Student Applications vs Database Study Materials */}
      <div style={{
        display: 'flex',
        gap: '12px',
        borderBottom: '2px solid #e2e8f0',
        marginBottom: '22px'
      }}>
        <button
          onClick={() => setActiveAdminTab('applications')}
          style={{
            padding: '11px 18px',
            background: 'none',
            border: 'none',
            borderBottom: activeAdminTab === 'applications' ? '3px solid #0284c7' : '3px solid transparent',
            marginBottom: '-2px',
            fontWeight: activeAdminTab === 'applications' ? 700 : 500,
            fontSize: '0.92rem',
            color: activeAdminTab === 'applications' ? '#0284c7' : '#64748b',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.15s ease'
          }}
        >
          <GraduationCap size={18} />
          Student Applications ({applications.length})
        </button>
        <button
          onClick={() => setActiveAdminTab('materials')}
          style={{
            padding: '11px 18px',
            background: 'none',
            border: 'none',
            borderBottom: activeAdminTab === 'materials' ? '3px solid #0284c7' : '3px solid transparent',
            marginBottom: '-2px',
            fontWeight: activeAdminTab === 'materials' ? 700 : 500,
            fontSize: '0.92rem',
            color: activeAdminTab === 'materials' ? '#0284c7' : '#64748b',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.15s ease'
          }}
        >
          <BookOpen size={18} />
          Database Study Materials ({materials.length})
        </button>
        <button
          onClick={() => {
            setActiveAdminTab('cms');
            loadCmsContent(selectedCmsPage);
          }}
          style={{
            padding: '11px 18px',
            background: 'none',
            border: 'none',
            borderBottom: activeAdminTab === 'cms' ? '3px solid #0284c7' : '3px solid transparent',
            marginBottom: '-2px',
            fontWeight: activeAdminTab === 'cms' ? 700 : 500,
            fontSize: '0.92rem',
            color: activeAdminTab === 'cms' ? '#0284c7' : '#64748b',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.15s ease'
          }}
        >
          <Globe size={18} />
          Website CMS Content Editor (Real-Time DB)
        </button>
      </div>

      {activeAdminTab === 'applications' ? (
        <>
          {/* Metric Cards */}
          <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          background: '#fff',
          padding: '18px 20px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>Total Applied</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>{totalCount}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}>
            <User size={20} />
          </div>
        </div>

        <div style={{
          background: '#fff',
          padding: '18px 20px',
          borderRadius: '12px',
          border: '1px solid #fed7aa',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#ea580c', textTransform: 'uppercase' }}>Pending Review</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#c2410c', marginTop: '4px' }}>{pendingCount}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#ffedd5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ea580c' }}>
            <Clock size={20} />
          </div>
        </div>

        <div style={{
          background: '#fff',
          padding: '18px 20px',
          borderRadius: '12px',
          border: '1px solid #bae6fd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0284c7', textTransform: 'uppercase' }}>Shortlisted</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0369a1', marginTop: '4px' }}>{shortlistedCount}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7' }}>
            <Award size={20} />
          </div>
        </div>

        <div style={{
          background: '#fff',
          padding: '18px 20px',
          borderRadius: '12px',
          border: '1px solid #bbf7d0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#16a34a', textTransform: 'uppercase' }}>Active / Enrolled</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#15803d', marginTop: '4px' }}>{enrolledCount}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a' }}>
            <CheckCircle2 size={20} />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        background: '#fff',
        padding: '16px 20px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        marginBottom: '20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <Search size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            type="text"
            placeholder="Search by student name, email, phone, or college..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.88rem',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={trackFilter}
            onChange={e => setTrackFilter(e.target.value)}
            style={{
              padding: '9px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.85rem',
              background: '#fff',
              color: '#334155'
            }}
          >
            <option value="all">All Tracks</option>
            <option value="Full-Stack">Full-Stack Development</option>
            <option value="AI">AI & Machine Learning</option>
            <option value="Cloud">Cloud & DevOps</option>
            <option value="Mobile">Mobile App Dev</option>
            <option value="Cyber">Cybersecurity</option>
            <option value="UI">UI/UX Product Design</option>
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{
              padding: '9px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.85rem',
              background: '#fff',
              color: '#334155'
            }}
          >
            <option value="all">All Statuses</option>
            <option value="applied">Applied (Pending)</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="enrolled">Enrolled</option>
            <option value="completed">Completed</option>
            <option value="rejected">Rejected</option>
          </select>

          <button
            type="button"
            onClick={handleExportCSV}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: 'none',
              background: '#16a34a',
              color: '#ffffff',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(22, 163, 74, 0.25)',
              transition: 'background 0.15s ease'
            }}
          >
            <Download size={15} />
            <span>Export to Excel (CSV)</span>
          </button>
        </div>
      </div>

      {/* Applications Table */}
      <div style={{
        background: '#fff',
        borderRadius: '14px',
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
      }}>
        {loading ? (
          <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
            <RefreshCw size={28} className="animate-spin" style={{ margin: '0 auto 12px', color: '#0284c7' }} />
            <div>Loading internship applications...</div>
          </div>
        ) : filteredApps.length === 0 ? (
          <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
            <GraduationCap size={36} style={{ margin: '0 auto 12px', color: '#cbd5e1' }} />
            <h4 style={{ margin: 0, color: '#0f172a', fontSize: '1.1rem' }}>No internship applications found</h4>
            <p style={{ margin: '6px 0 0', fontSize: '0.88rem' }}>
              When students apply at <code>/internship</code>, their complete details appear here in real-time.
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  <th style={{ padding: '14px 18px' }}>Student Info</th>
                  <th style={{ padding: '14px 18px' }}>Track & Duration</th>
                  <th style={{ padding: '14px 18px' }}>Plan & Fee Status</th>
                  <th style={{ padding: '14px 18px' }}>College / Batch</th>
                  <th style={{ padding: '14px 18px' }}>Date Applied</th>
                  <th style={{ padding: '14px 18px' }}>Status</th>
                  <th style={{ padding: '14px 18px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map((app, index) => {
                  const studentName = app.fullName || app.name || 'Anonymous Student';
                  const cleanPhone = (app.phone || '').replace(/[^0-9]/g, '');
                  const waNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hello ${studentName}, this is regarding your internship application at Hyper InfoSoft for the ${app.track || 'Internship'} program.`)}`;

                  const statusColors = {
                    applied: { bg: '#ffedd5', text: '#c2410c', border: '#fed7aa', label: 'Pending Review' },
                    shortlisted: { bg: '#e0f2fe', text: '#0284c7', border: '#bae6fd', label: 'Shortlisted' },
                    enrolled: { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0', label: 'Enrolled' },
                    completed: { bg: '#ede9fe', text: '#6d28d9', border: '#ddd6fe', label: 'Certified' },
                    rejected: { bg: '#fee2e2', text: '#b91c1c', border: '#fecaca', label: 'Rejected' },
                  };
                  const currentStatus = statusColors[app.status || 'applied'] || statusColors.applied;
                  const isPaidTrack = (app.internshipType === 'paid' || app.plan === 'paid');

                  return (
                    <tr 
                      key={app.id || index}
                      style={{ 
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'background 0.15s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>{studentName}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>{app.email}</div>
                        <div style={{ fontSize: '0.78rem', color: '#0284c7', marginTop: '2px', fontWeight: 600 }}>{app.phone}</div>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ fontWeight: 600, color: '#1e293b' }}>{app.track || 'Full-Stack Development'}</div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>{app.duration || '3 Months'}</div>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        {isPaidTrack ? (
                          <div>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              background: '#fdf4ff',
                              color: '#9333ea',
                              border: '1px solid #f0abfc',
                              fontWeight: 700,
                              fontSize: '0.74rem'
                            }}>
                              ⭐ Fast-Track Pro (₹2,999)
                            </span>
                            <div style={{ marginTop: '5px' }}>
                              {app.paymentStatus === 'paid' ? (
                                <span style={{
                                  background: '#dcfce7',
                                  color: '#15803d',
                                  border: '1px solid #bbf7d0',
                                  padding: '2px 7px',
                                  borderRadius: '4px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '3px'
                                }}>
                                  <CheckCircle2 size={11} /> Verified Paid
                                </span>
                              ) : app.paymentStatus === 'pending_verification' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                                  <span style={{
                                    background: '#fef3c7',
                                    color: '#b45309',
                                    border: '1px solid #fde68a',
                                    padding: '2px 6px',
                                    borderRadius: '4px',
                                    fontSize: '0.72rem',
                                    fontWeight: 700
                                  }}>
                                    UTR: {app.paymentReference || 'Submitted'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleApprovePayment(app.id)}
                                    style={{
                                      background: '#16a34a',
                                      color: '#fff',
                                      border: 'none',
                                      borderRadius: '4px',
                                      padding: '3px 8px',
                                      fontSize: '0.72rem',
                                      fontWeight: 700,
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '3px',
                                      boxShadow: '0 1px 3px rgba(22, 163, 74, 0.3)'
                                    }}
                                    title="Verify UPI payment and enroll candidate"
                                  >
                                    <CheckCircle2 size={11} /> Approve Payment
                                  </button>
                                </div>
                              ) : (
                                <span style={{
                                  background: '#f1f5f9',
                                  color: '#64748b',
                                  border: '1px solid #e2e8f0',
                                  padding: '2px 7px',
                                  borderRadius: '4px',
                                  fontSize: '0.72rem',
                                  fontWeight: 600
                                }}>
                                  Fee Pending
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              background: '#f0f9ff',
                              color: '#0369a1',
                              border: '1px solid #bae6fd',
                              fontWeight: 600,
                              fontSize: '0.74rem'
                            }}>
                              Free Track (₹0)
                            </span>
                            <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '3px' }}>
                              Direct community access
                            </div>
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ color: '#334155', fontWeight: 500 }}>{app.college || 'N/A'}</div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Passout: {app.graduationYear || app.grad_year || 'N/A'}</div>
                      </td>
                      <td style={{ padding: '14px 18px', color: '#64748b', fontSize: '0.82rem' }}>
                        {new Date(app.createdAt || app.created_at || Date.now()).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <select
                          value={app.status || 'applied'}
                          onChange={e => handleStatusChange(app.id, e.target.value)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            background: currentStatus.bg,
                            color: currentStatus.text,
                            border: `1px solid ${currentStatus.border}`,
                            cursor: 'pointer',
                            outline: 'none'
                          }}
                        >
                          <option value="applied">Applied</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="enrolled">Enrolled</option>
                          <option value="completed">Certified</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </td>
                      <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '6px' }}>
                          {cleanPhone && (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="Chat on WhatsApp"
                              style={{
                                padding: '6px 9px',
                                background: '#25D366',
                                color: '#fff',
                                borderRadius: '6px',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.75rem',
                                fontWeight: 600
                              }}
                            >
                              <MessageSquare size={13} style={{ marginRight: '4px' }} /> WA
                            </a>
                          )}
                          <a
                            href={`mailto:${app.email}?subject=Hyper InfoSoft Internship Application - ${encodeURIComponent(app.track || 'Track')}&body=Dear ${encodeURIComponent(studentName)},%0D%0A%0D%0AThank you for applying for the Internship Program at Hyper InfoSoft.`}
                            title="Send Email"
                            style={{
                              padding: '6px 9px',
                              background: '#eff6ff',
                              color: '#2563eb',
                              borderRadius: '6px',
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              border: '1px solid #bfdbfe'
                            }}
                          >
                            <Mail size={13} />
                          </a>
                          <button
                            onClick={() => setSelectedApp(app)}
                            title="View Full Details"
                            style={{
                              padding: '6px 9px',
                              background: '#f1f5f9',
                              color: '#334155',
                              border: '1px solid #cbd5e1',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <Eye size={13} />
                          </button>
                          <button
                            onClick={() => handleCopyStudent(app)}
                            title="Copy Student Details (WhatsApp, Excel, CRM)"
                            style={{
                              padding: '6px 10px',
                              background: '#f0fdf4',
                              color: '#15803d',
                              border: '1px solid #bbf7d0',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700
                            }}
                          >
                            <Copy size={13} /> Copy
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePrintOfferLetter(app)}
                            title="Generate Official Stamped Offer Letter PDF"
                            style={{
                              padding: '6px 10px',
                              background: '#eff6ff',
                              color: '#0369a1',
                              border: '1px solid #bae6fd',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700
                            }}
                          >
                            <FileText size={13} /> Offer Letter
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
        </>
      ) : activeAdminTab === 'materials' ? (
        /* Database Study Materials View */
        <div style={{
          background: '#fff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={20} color="#0284c7" />
                Internship Study Materials Repository (Database-Driven)
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: '#64748b' }}>
                Directly synchronized with the SQL Server <code>internship_materials</code> table. Covers Python, Java, Web, Cloud & Company Case Studies.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowImportModal(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#fff',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)'
                }}
              >
                <UploadCloud size={15} />
                Import (Excel / PDF)
              </button>
              <button
                type="button"
                onClick={() => setShowAddMaterialModal(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#0f172a',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#fff',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(15, 23, 42, 0.2)'
                }}
              >
                <Plus size={15} />
                Add Single Material
              </button>
              <button
                type="button"
                onClick={loadMaterials}
                disabled={loadingMaterials}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#fff',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#334155',
                  cursor: 'pointer'
                }}
              >
                <RefreshCw size={14} className={loadingMaterials ? 'animate-spin' : ''} />
                Refresh Materials
              </button>
            </div>
          </div>

          {loadingMaterials ? (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
              <RefreshCw size={28} className="animate-spin" style={{ margin: '0 auto 12px', color: '#0284c7' }} />
              <div>Fetching study materials from database...</div>
            </div>
          ) : materials.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: '#64748b' }}>
              <AlertCircle size={32} style={{ margin: '0 auto 10px', color: '#94a3b8' }} />
              <p>No study materials found in database.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    <th style={{ padding: '12px 16px' }}>Material / Module</th>
                    <th style={{ padding: '12px 16px' }}>Technology Track</th>
                    <th style={{ padding: '12px 16px' }}>Category & Level</th>
                    <th style={{ padding: '12px 16px' }}>Access</th>
                    <th style={{ padding: '12px 16px' }}>Duration</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>Resource Link</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((mat, i) => (
                    <tr key={mat.id || i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>{mat.title}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px', maxWidth: '340px' }}>
                          {mat.short_description || mat.shortDescription}
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: '#f1f5f9',
                          color: '#334155',
                          fontWeight: 600,
                          fontSize: '0.75rem'
                        }}>
                          {mat.track}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 600, color: '#0f172a' }}>{mat.category}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Level: {mat.level}</div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: (mat.access_type || mat.accessType) === 'Paid' ? '#fef3c7' : '#dcfce7',
                          color: (mat.access_type || mat.accessType) === 'Paid' ? '#92400e' : '#15803d'
                        }}>
                          {(mat.access_type || mat.accessType || 'Free').toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', color: '#64748b' }}>
                        {mat.duration || 'Flexible'}
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                        {(mat.resource_url || mat.resourceUrl) ? (
                          <a
                            href={mat.resource_url || mat.resourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '5px 10px',
                              borderRadius: '6px',
                              background: '#eff6ff',
                              color: '#0284c7',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              textDecoration: 'none'
                            }}
                          >
                            Open Link <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Direct in Portal</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        /* Website CMS Content Editor View */
        <div style={{
          background: '#fff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
          padding: '24px'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '20px',
            paddingBottom: '18px',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#e0f2fe',
                  color: '#0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Globe size={20} />
                </div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                  Website Content Management System (Live SQL Server Sync)
                </h3>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: '#64748b' }}>
                Edit headings, subheadings, paragraphs, and contact credentials stored in the <code>dynamic_contents</code> table. Changes publish live to your visitors immediately.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => loadCmsContent(selectedCmsPage)}
                disabled={loadingCms}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#fff',
                  color: '#334155',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <RefreshCw size={14} className={loadingCms ? 'animate-spin' : ''} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleSaveCms}
                disabled={isSavingCms}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                  color: '#fff',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(22, 163, 74, 0.35)',
                  transition: 'transform 0.1s ease'
                }}
              >
                <Save size={16} className={isSavingCms ? 'animate-spin' : ''} />
                {isSavingCms ? 'Saving to Database...' : 'Save All Page Changes to DB'}
              </button>
            </div>
          </div>

          {/* Page Selector Tabs */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            background: '#f8fafc',
            padding: '8px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            marginBottom: '24px'
          }}>
            {[
              { id: 'home', label: 'Home Page', icon: '🏠' },
              { id: 'about', label: 'About Us', icon: '🏢' },
              { id: 'enterprise', label: 'Enterprise ERP', icon: '⚡' },
              { id: 'services', label: 'Services & Cloud', icon: '🛠' },
              { id: 'contact', label: 'Contact & HQ Details', icon: '📞' },
              { id: 'internship', label: 'Academy & Internship', icon: '🎓' }
            ].map(p => {
              const active = selectedCmsPage === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedCmsPage(p.id);
                    loadCmsContent(p.id);
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: active ? '#0284c7' : 'transparent',
                    color: active ? '#fff' : '#475569',
                    fontSize: '0.86rem',
                    fontWeight: active ? 700 : 500,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: active ? '0 2px 6px rgba(2, 132, 199, 0.3)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{p.icon}</span>
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          {/* Content Sections Editor */}
          {loadingCms ? (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
              <RefreshCw size={32} className="animate-spin" style={{ margin: '0 auto 12px', color: '#0284c7' }} />
              <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>Loading dynamic content from SQL Server database...</div>
            </div>
          ) : cmsContent.length === 0 ? (
            <div style={{
              padding: '40px 20px',
              textAlign: 'center',
              background: '#f8fafc',
              borderRadius: '12px',
              border: '1.5px dashed #cbd5e1'
            }}>
              <Layers size={36} style={{ margin: '0 auto 12px', color: '#94a3b8' }} />
              <h4 style={{ margin: 0, color: '#0f172a', fontSize: '1.1rem' }}>No dynamic content sections found for '{selectedCmsPage}' page</h4>
              <p style={{ margin: '6px 0 16px', color: '#64748b', fontSize: '0.88rem' }}>
                You can create a new dynamic block for this page to customize its headings and paragraphs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCmsContent([
                    {
                      page: selectedCmsPage,
                      section: 'hero',
                      heading: `${selectedCmsPage.toUpperCase()} Main Title`,
                      sub_heading: 'ENTERPRISE EXCELLENCE',
                      para: 'Welcome to Hyper InfoSoft Technologies enterprise solutions.',
                      brief: 'Updated via CMS Editor'
                    }
                  ]);
                }}
                style={{
                  padding: '9px 18px',
                  background: '#0284c7',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Plus size={15} /> Add Initial Content Block
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cmsContent.map((item, index) => (
                <div
                  key={item.id || index}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '20px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                    paddingBottom: '10px',
                    borderBottom: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        background: '#0f172a',
                        color: '#fff',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontFamily: 'monospace'
                      }}>
                        SECTION: {item.section?.toUpperCase()}
                      </span>
                      <span style={{
                        background: '#e0f2fe',
                        color: '#0284c7',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '6px'
                      }}>
                        Page: {item.page}
                      </span>
                      {item.id && (
                        <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>
                          (Database Record #{item.id})
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                        HEADING / MAIN TITLE
                      </label>
                      <input
                        type="text"
                        value={item.heading || ''}
                        onChange={e => handleCmsFieldChange(index, 'heading', e.target.value)}
                        placeholder="e.g. Enterprise ERP Solutions"
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          background: '#fff',
                          color: '#0f172a',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                        SUB-HEADING / BADGE / TAGLINE
                      </label>
                      <input
                        type="text"
                        value={item.sub_heading || ''}
                        onChange={e => handleCmsFieldChange(index, 'sub_heading', e.target.value)}
                        placeholder="e.g. RELIABLE ARCHITECTURE"
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          background: '#fff',
                          color: '#0f172a',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                      PARAGRAPH / MAIN BODY DESCRIPTION
                    </label>
                    <textarea
                      rows={3}
                      value={item.para || ''}
                      onChange={e => handleCmsFieldChange(index, 'para', e.target.value)}
                      placeholder="Detailed content for this section..."
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.88rem',
                        background: '#fff',
                        color: '#0f172a',
                        resize: 'vertical',
                        boxSizing: 'border-box',
                        lineHeight: 1.5
                      }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                        BRIEF NOTE / HIGHLIGHT / SLA TIME
                      </label>
                      <input
                        type="text"
                        value={item.brief || ''}
                        onChange={e => handleCmsFieldChange(index, 'brief', e.target.value)}
                        placeholder="e.g. Quick response within 4 hours during business days."
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.85rem',
                          background: '#fff',
                          color: '#334155',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                        SHORT DESCRIPTION / CERTIFICATION BADGE
                      </label>
                      <input
                        type="text"
                        value={item.short_description || ''}
                        onChange={e => handleCmsFieldChange(index, 'short_description', e.target.value)}
                        placeholder="e.g. ISO 9001:2015 Certified | MSME Registered"
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.85rem',
                          background: '#fff',
                          color: '#334155',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  {/* If items metadata object exists (e.g. Contact info: phone, address, email) */}
                  {item.items && typeof item.items === 'object' && !Array.isArray(item.items) && (
                    <div style={{ marginTop: '16px', padding: '14px', background: '#fff', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0369a1', textTransform: 'uppercase', marginBottom: '10px' }}>
                        Company Contact & Office Metadata
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                        {['address', 'phone', 'email', 'support_email', 'hours'].map(k => (
                          <div key={k}>
                            <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                              {k.replace('_', ' ')}
                            </label>
                            <input
                              type="text"
                              value={item.items[k] || ''}
                              onChange={e => {
                                const newItems = { ...item.items, [k]: e.target.value };
                                handleCmsFieldChange(index, 'items', newItems);
                              }}
                              style={{
                                width: '100%',
                                padding: '6px 10px',
                                borderRadius: '6px',
                                border: '1px solid #e2e8f0',
                                fontSize: '0.82rem',
                                marginTop: '3px',
                                boxSizing: 'border-box'
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* If items array exists (e.g. metric cards or advantages) */}
                  {Array.isArray(item.items) && item.items.length > 0 && (
                    <div style={{ marginTop: '12px', padding: '8px 12px', background: '#e0f2fe', borderRadius: '6px', color: '#0369a1', fontSize: '0.78rem', fontWeight: 600 }}>
                      📦 Structured Sub-Items: {item.items.length} cards connected to this section.
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom Sticky Action Bar */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 20px',
                background: '#f8fafc',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                marginTop: '10px'
              }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Ready to deploy these changes to the live site? Click save to sync with SQL Server.
                </div>
                <button
                  type="button"
                  onClick={handleSaveCms}
                  disabled={isSavingCms}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '10px 22px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(22, 163, 74, 0.35)'
                  }}
                >
                  <Save size={16} className={isSavingCms ? 'animate-spin' : ''} />
                  {isSavingCms ? 'Saving...' : 'Save All Page Changes to DB'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Detail Modal */}
      {selectedApp && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedApp(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '8px',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              ✕
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: '#e0f2fe',
                color: '#0284c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>
                  {selectedApp.fullName || selectedApp.name}
                </h3>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Applied on {new Date(selectedApp.createdAt || selectedApp.created_at || Date.now()).toLocaleString()}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Track</div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem', marginTop: '3px' }}>{selectedApp.track}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Duration</div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem', marginTop: '3px' }}>{selectedApp.duration}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Email Address</div>
                <div style={{ fontWeight: 600, color: '#0284c7', fontSize: '0.88rem', marginTop: '3px' }}>{selectedApp.email}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Phone / WhatsApp</div>
                <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.88rem', marginTop: '3px' }}>{selectedApp.phone}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>College / University</div>
                <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.88rem', marginTop: '3px' }}>{selectedApp.college || 'N/A'}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Graduation Year</div>
                <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.88rem', marginTop: '3px' }}>{selectedApp.graduationYear || selectedApp.grad_year || 'N/A'}</div>
              </div>
            </div>

            {(selectedApp.github || selectedApp.linkedin) && (
              <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
                {selectedApp.github && (
                  <a 
                    href={selectedApp.github} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      background: '#0f172a',
                      color: '#fff',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    GitHub Profile <ExternalLink size={13} />
                  </a>
                )}
                {selectedApp.linkedin && (
                  <a 
                    href={selectedApp.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      background: '#0a66c2',
                      color: '#fff',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    LinkedIn Profile <ExternalLink size={13} />
                  </a>
                )}
              </div>
            )}

            {selectedApp.notes && (
              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', marginBottom: '20px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>Student Motivation & Goals</div>
                <p style={{ margin: 0, color: '#334155', fontSize: '0.88rem', lineHeight: 1.5 }}>{selectedApp.notes}</p>
              </div>
            )}

            {/* Plan & Payment Status Card */}
            <div style={{
              background: (selectedApp.internshipType === 'paid' || selectedApp.plan === 'paid') ? '#fdf4ff' : '#f0f9ff',
              border: `1px solid ${(selectedApp.internshipType === 'paid' || selectedApp.plan === 'paid') ? '#f0abfc' : '#bae6fd'}`,
              borderRadius: '12px',
              padding: '14px 16px',
              marginBottom: '18px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: (selectedApp.internshipType === 'paid' || selectedApp.plan === 'paid') ? '#9333ea' : '#0369a1', textTransform: 'uppercase' }}>
                  {(selectedApp.internshipType === 'paid' || selectedApp.plan === 'paid') ? '⭐ Fast-Track Pro (₹2,999)' : 'Free Community Track (₹0)'}
                </div>
                <div>
                  {selectedApp.paymentStatus === 'paid' ? (
                    <span style={{ background: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800 }}>
                      ✓ Verified Paid
                    </span>
                  ) : selectedApp.paymentStatus === 'pending_verification' ? (
                    <span style={{ background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800 }}>
                      Pending Approval
                    </span>
                  ) : (
                    <span style={{ background: '#f1f5f9', color: '#64748b', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                      {selectedApp.paymentStatus || 'Free'}
                    </span>
                  )}
                </div>
              </div>

              {selectedApp.paymentReference && (
                <div style={{ background: '#fff', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>SUBMITTED UPI UTR NUMBER:</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', fontFamily: 'monospace' }}>
                      {selectedApp.paymentReference}
                    </div>
                  </div>
                  {selectedApp.paymentStatus !== 'paid' && (
                    <button
                      type="button"
                      onClick={() => handleApprovePayment(selectedApp.id)}
                      style={{
                        padding: '6px 12px',
                        background: '#16a34a',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        boxShadow: '0 2px 6px rgba(22, 163, 74, 0.3)'
                      }}
                    >
                      <CheckCircle2 size={13} /> Approve Payment & Enroll
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Direct WhatsApp and Offer Letter Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '14px' }}>
              {selectedApp.phone && (
                <a
                  href={`https://wa.me/${(selectedApp.phone || '').replace(/[^0-9]/g, '').length === 10 ? '91' + (selectedApp.phone || '').replace(/[^0-9]/g, '') : (selectedApp.phone || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${selectedApp.fullName || selectedApp.name || 'Student'}, this is regarding your internship application at Hyper InfoSoft for the ${selectedApp.track || 'Internship'} program.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '11px 16px',
                    background: '#25D366',
                    color: '#fff',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    boxShadow: '0 2px 6px rgba(37, 211, 102, 0.3)'
                  }}
                >
                  <MessageSquare size={16} /> Open WhatsApp Chat
                </a>
              )}
              <button
                type="button"
                onClick={() => handlePrintOfferLetter(selectedApp)}
                style={{
                  padding: '11px 16px',
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  boxShadow: '0 2px 6px rgba(2, 132, 199, 0.3)'
                }}
              >
                <FileText size={16} /> Print / Save Offer Letter (PDF)
              </button>
            </div>

            {/* 1-Click Copy Student Record for WhatsApp / Excel / CRM */}
            <div style={{ marginBottom: '20px' }}>
              <button
                type="button"
                onClick={() => handleCopyStudent(selectedApp)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#f8fafc',
                  color: '#0369a1',
                  border: '1.5px solid #bae6fd',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Copy size={16} /> Copy Full Student Details (WhatsApp / Excel Ready)
              </button>
            </div>

            {/* Change Status in Modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>Current Status:</span>
                <select
                  value={selectedApp.status || 'applied'}
                  onChange={e => handleStatusChange(selectedApp.id, e.target.value)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}
                >
                  <option value="applied">Applied (Pending)</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="enrolled">Enrolled</option>
                  <option value="completed">Certified</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedApp(null)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: '#0f172a',
                  color: '#fff',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Study Material Modal */}
      {showAddMaterialModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '680px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '28px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Plus size={20} color="#0284c7" /> Add New Study Material / Video
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  Saved directly to the <code>internship_materials</code> database table.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddMaterialModal(false)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 800, color: '#64748b' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMaterial} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                  Material / Module Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Python 3.12 Core & OOP Master Handbook"
                  value={materialForm.title}
                  onChange={e => setMaterialForm({ ...materialForm, title: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Technology Track *
                  </label>
                  <select
                    value={materialForm.track}
                    onChange={e => setMaterialForm({ ...materialForm, track: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#fff', boxSizing: 'border-box' }}
                  >
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="Full-Stack Web & ERP">Full-Stack Web & ERP</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Category *
                  </label>
                  <select
                    value={materialForm.category}
                    onChange={e => setMaterialForm({ ...materialForm, category: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#fff', boxSizing: 'border-box' }}
                  >
                    <option value="Study Material">Study Material</option>
                    <option value="Video Tutorial">Video Tutorial</option>
                    <option value="Company Profile">Company Profile</option>
                    <option value="Marketing Material">Marketing Material</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Access Type *
                  </label>
                  <select
                    value={materialForm.access_type}
                    onChange={e => setMaterialForm({ ...materialForm, access_type: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#fff', boxSizing: 'border-box' }}
                  >
                    <option value="free">Free (All Enrolled Students)</option>
                    <option value="paid">Paid (Pro Fast-Track)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Difficulty Level
                  </label>
                  <select
                    value={materialForm.level}
                    onChange={e => setMaterialForm({ ...materialForm, level: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', background: '#fff', boxSizing: 'border-box' }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Duration / Hours
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4 Modules (12 Hours)"
                    value={materialForm.duration}
                    onChange={e => setMaterialForm({ ...materialForm, duration: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                    Resource / Video / GitHub Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://docs.python.org/ or Video URL"
                    value={materialForm.resource_url}
                    onChange={e => setMaterialForm({ ...materialForm, resource_url: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                  Short Summary
                </label>
                <input
                  type="text"
                  placeholder="1-sentence overview of the module..."
                  value={materialForm.short_description}
                  onChange={e => setMaterialForm({ ...materialForm, short_description: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                  Detailed Description &amp; Syllabus
                </label>
                <textarea
                  rows={3}
                  placeholder="Detailed breakdown of concepts covered, weekly milestones..."
                  value={materialForm.detailed_description}
                  onChange={e => setMaterialForm({ ...materialForm, detailed_description: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', resize: 'vertical', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddMaterialModal(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', background: '#f1f5f9', border: '1px solid #cbd5e1', fontWeight: 600, color: '#475569', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingMaterial}
                  style={{ padding: '9px 20px', borderRadius: '8px', background: '#0284c7', border: 'none', fontWeight: 700, color: '#fff', cursor: 'pointer', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.3)' }}
                >
                  {isSavingMaterial ? 'Saving to Database...' : 'Save Material'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* ─── Admin Import (Excel / PDF) Modal ─── */}
      {showImportModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            maxWidth: '820px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '28px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
            position: 'relative'
          }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#0284c7', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UploadCloud size={22} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                    Admin: Import Study Materials (Excel / PDF)
                  </h3>
                  <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                    Bulk upload syllabus from Excel (.xlsx / .csv) or upload direct PDF guides
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 800, color: '#64748b' }}
              >
                ✕
              </button>
            </div>

            {/* Tab Switcher */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '20px' }}>
              <button
                type="button"
                onClick={() => setImportTab('excel')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: importTab === 'excel' ? '#0284c7' : '#f1f5f9',
                  color: importTab === 'excel' ? '#fff' : '#475569',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FileSpreadsheet size={15} />
                <span>Import from Excel / CSV</span>
              </button>
              <button
                type="button"
                onClick={() => setImportTab('pdf')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: importTab === 'pdf' ? '#dc2626' : '#f1f5f9',
                  color: importTab === 'pdf' ? '#fff' : '#475569',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FileText size={15} />
                <span>Upload PDF Document</span>
              </button>
            </div>

            {/* Tab 1: Excel / CSV Import */}
            {importTab === 'excel' && (
              <div>
                <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '14px 18px', marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ fontSize: '0.82rem', color: '#0369a1' }}>
                    <strong>Bulk Excel Import:</strong> Upload <code>.xlsx</code>, <code>.xls</code>, or <code>.csv</code>.
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadSampleTemplate}
                    style={{ background: '#fff', color: '#0284c7', border: '1.5px solid #0284c7', borderRadius: '6px', padding: '6px 12px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Download size={13} />
                    <span>Download Excel Template</span>
                  </button>
                </div>

                <input type="file" ref={excelInputRef} accept=".xlsx,.xls,.csv" onChange={handleExcelFileChange} style={{ display: 'none' }} />

                <div
                  onClick={() => excelInputRef.current?.click()}
                  style={{ border: '2px dashed #93c5fd', borderRadius: '12px', background: '#f8fafc', padding: '30px 16px', textAlign: 'center', cursor: 'pointer', marginBottom: '18px' }}
                >
                  <FileSpreadsheet size={32} color="#0284c7" style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.94rem' }}>
                    {excelFile ? excelFile.name : 'Click to select or drag & drop Excel / CSV spreadsheet'}
                  </div>
                </div>

                {excelPreviewData.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#166534', background: '#dcfce7', padding: '3px 10px', borderRadius: '12px' }}>
                        ✓ {excelPreviewData.length} Items Detected
                      </span>
                      <button type="button" onClick={() => { setExcelFile(null); setExcelPreviewData([]); }} style={{ background: 'none', border: 'none', color: '#dc2626', fontSize: '0.78rem', cursor: 'pointer' }}>
                        Clear
                      </button>
                    </div>

                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflowX: 'auto', maxHeight: '200px', marginBottom: '18px' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                        <thead style={{ background: '#f8fafc' }}>
                          <tr>
                            <th style={{ padding: '6px 10px', textAlign: 'left' }}>#</th>
                            <th style={{ padding: '6px 10px', textAlign: 'left' }}>Title</th>
                            <th style={{ padding: '6px 10px', textAlign: 'left' }}>Track</th>
                            <th style={{ padding: '6px 10px', textAlign: 'left' }}>Plan</th>
                            <th style={{ padding: '6px 10px', textAlign: 'left' }}>Level</th>
                          </tr>
                        </thead>
                        <tbody>
                          {excelPreviewData.map((r, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                              <td style={{ padding: '6px 10px', color: '#94a3b8' }}>{i + 1}</td>
                              <td style={{ padding: '6px 10px', fontWeight: 700 }}>{r.title}</td>
                              <td style={{ padding: '6px 10px', color: '#0284c7' }}>{r.track}</td>
                              <td style={{ padding: '6px 10px' }}>{r.access_type}</td>
                              <td style={{ padding: '6px 10px', color: '#64748b' }}>{r.level}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button type="button" onClick={() => setShowImportModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmImport}
                        disabled={isImporting}
                        style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 800, cursor: isImporting ? 'not-allowed' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      >
                        {isImporting ? 'Importing...' : `Confirm & Import ${excelPreviewData.length} Items to Database`}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: PDF Upload */}
            {importTab === 'pdf' && (
              <form onSubmit={handlePdfUploadSubmit}>
                <input type="file" ref={pdfInputRef} accept=".pdf" onChange={handlePdfFileChange} style={{ display: 'none' }} />

                <div
                  onClick={() => pdfInputRef.current?.click()}
                  style={{ border: '2px dashed #f87171', borderRadius: '12px', background: '#fef2f2', padding: '26px 16px', textAlign: 'center', cursor: 'pointer', marginBottom: '16px' }}
                >
                  <FileText size={30} color="#dc2626" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontWeight: 800, color: '#991b1b', fontSize: '0.92rem' }}>
                    {pdfFile ? `✓ Selected: ${pdfFile.name} (${(pdfFile.size / (1024 * 1024)).toFixed(2)} MB)` : 'Click to select or drag & drop PDF document'}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Title *</label>
                    <input type="text" required value={pdfForm.title} onChange={e => setPdfForm({ ...pdfForm, title: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Track *</label>
                    <select value={pdfForm.track} onChange={e => setPdfForm({ ...pdfForm, track: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.84rem', background: '#fff', boxSizing: 'border-box' }}>
                      <option value="Full-Stack Web & ERP">Full-Stack Web &amp; ERP</option>
                      <option value="Python">Python &amp; AI</option>
                      <option value="Java">Java &amp; Spring Boot</option>
                      <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Access Plan *</label>
                    <select value={pdfForm.access_type} onChange={e => setPdfForm({ ...pdfForm, access_type: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.84rem', background: '#fff', boxSizing: 'border-box' }}>
                      <option value="free">Free Preview</option>
                      <option value="paid">Paid Masterclass</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Duration / Pages</label>
                    <input type="text" value={pdfForm.duration} onChange={e => setPdfForm({ ...pdfForm, duration: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Short Synopsis</label>
                  <textarea rows={2} value={pdfForm.short_description} onChange={e => setPdfForm({ ...pdfForm, short_description: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button type="button" onClick={() => setShowImportModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>
                    Cancel
                  </button>
                  <button type="submit" disabled={isUploadingPdf || !pdfFile} style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: '#dc2626', color: '#fff', fontWeight: 800, cursor: isUploadingPdf || !pdfFile ? 'not-allowed' : 'pointer' }}>
                    {isUploadingPdf ? 'Uploading PDF...' : 'Upload PDF Document'}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
