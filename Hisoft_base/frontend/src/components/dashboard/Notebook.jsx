import React, { useState, useRef, useEffect } from 'react';
import { Book, FileText, LayoutDashboard, Share2, Clock, Tag, Trash2, Edit3, Camera, CheckSquare, Paperclip, PenTool, Mic, Video, ArrowLeft, Save, Plus, X, Play, Square, UploadCloud, Image as ImageIcon, Star, Search, MoreHorizontal, Maximize2, Wand2, Type, UserPlus, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Notebook() {
  const [activeTab, setActiveTab] = useState('all');
  const [currentView, setCurrentView] = useState('home'); 
  const [activeNoteId, setActiveNoteId] = useState(null);

  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Note colors pool
  const colors = ['#1a5f7a', '#f29c54', '#5ab083', '#d9534f', '#6c5ce7', '#e84393'];

  // Fetch notes on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/notes`);
      if (res.ok) {
        const data = await res.json();
        setNotes(data);
      }
    } catch (error) {
      toast.error('Failed to load notes');
    } finally {
      setIsLoading(false);
    }
  };

  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [todoItems, setTodoItems] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const mediaStreamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaDataUrl, setMediaDataUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);

  useEffect(() => {
    return () => stopMediaTracks();
  }, [currentView]);

  const stopMediaTracks = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const navItems = [
    { id: 'all', icon: <FileText size={18} />, label: 'All Notes' },
    { id: 'notebooks', icon: <Book size={18} />, label: 'Notebooks' },
    { id: 'whiteboards', icon: <LayoutDashboard size={18} />, label: 'Whiteboards' },
    { id: 'shared', icon: <Share2 size={18} />, label: 'Shared' },
  ];

  const bottomNavItems = [
    { id: 'reminders', icon: <Bell size={18} />, label: 'Reminders' },
    { id: 'tags', icon: <Tag size={18} />, label: 'Tags' },
    { id: 'trash', icon: <Trash2 size={18} />, label: 'Trash' },
  ];

  const quickActions = [
    { id: 'write', icon: <Edit3 size={18} />, label: 'Write' },
    { id: 'capture', icon: <Camera size={18} />, label: 'Capture' },
    { id: 'todo', icon: <CheckSquare size={18} />, label: 'To Do' },
    { id: 'attach', icon: <Paperclip size={18} />, label: 'Attach' },
    { id: 'draw', icon: <PenTool size={18} />, label: 'Draw' },
    { id: 'audio', icon: <Mic size={18} />, label: 'Audio' },
    { id: 'video', icon: <Video size={18} />, label: 'Video' },
  ];

  const handleActionClick = async (id) => {
    setNoteTitle('');
    setNoteContent('');
    setTodoItems([]);
    setMediaDataUrl(null);
    setAttachedFile(null);
    setActiveNoteId(null);
    setCurrentView(id);

    if (id === 'capture' || id === 'video') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: id === 'video' });
        mediaStreamRef.current = stream;
        setTimeout(() => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        }, 100);
      } catch (err) {
        toast.error('Could not access camera/microphone.');
        setCurrentView('home');
      }
    } else if (id === 'audio') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
      } catch (err) {
        toast.error('Could not access microphone.');
        setCurrentView('home');
      }
    }
  };

  const openNote = (note) => {
    setActiveNoteId(note.id);
    setCurrentView(note.type);
    setNoteTitle(note.title || '');
    if (note.type === 'write') setNoteContent(note.content || '');
    if (note.type === 'todo') setTodoItems(note.items || []);
    if (note.type === 'attach') setAttachedFile(note.file || null);
    if (['audio', 'video', 'capture', 'draw'].includes(note.type)) setMediaDataUrl(note.mediaUrl || null);
  };

  const handleSave = async () => {
    const titleToSave = noteTitle.trim() ? noteTitle : 'Untitled Note';
    
    let payload = {
      type: currentView,
      title: titleToSave,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    if (currentView === 'write') payload.content = noteContent;
    if (currentView === 'todo') payload.items = todoItems;
    if (currentView === 'draw' && canvasRef.current) payload.mediaUrl = canvasRef.current.toDataURL('image/png');
    if (['capture', 'video', 'audio'].includes(currentView)) payload.mediaUrl = mediaDataUrl;
    if (currentView === 'attach') payload.file = attachedFile; // attachedFile isn't supported in DB natively without file saving, but for local ERP longText might just hold the base64 dataUrl

    // If attaching, store base64 in mediaUrl
    if (currentView === 'attach' && attachedFile) {
        payload.mediaUrl = attachedFile.dataUrl;
        payload.title = attachedFile.name; // Use file name as title
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const savedNote = await res.json();
        setNotes([savedNote, ...notes]);
        toast.success('Saved successfully!');
      } else {
        toast.error('Failed to save note');
      }
    } catch (error) {
      toast.error('Network error');
    }

    stopMediaTracks();
    setCurrentView('home');
    setActiveNoteId(null);
  };

  const addTodoItem = () => {
    if (newTodo.trim()) {
      setTodoItems([...todoItems, { text: newTodo, done: false }]);
      setNewTodo('');
    }
  };
  
  const toggleTodo = (index) => {
    const updated = [...todoItems];
    updated[index].done = !updated[index].done;
    setTodoItems(updated);
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setIsDrawing(true);
  };
  const drawLine = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };
  const endDrawing = () => setIsDrawing(false);

  const takeSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    setMediaDataUrl(canvas.toDataURL('image/png'));
    toast.success('Photo captured!');
  };

  const startRecording = () => {
    if (!mediaStreamRef.current) return;
    recordedChunksRef.current = [];
    const options = { mimeType: currentView === 'video' ? 'video/webm' : 'audio/webm' };
    try {
      const mediaRecorder = new MediaRecorder(mediaStreamRef.current, options);
      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: options.mimeType });
        const url = URL.createObjectURL(blob);
        setMediaDataUrl(url);
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (e) {
      toast.error('MediaRecorder not supported on this browser.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.success('Recording saved!');
    }
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };
  
  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setAttachedFile({ name: file.name, type: file.type, dataUrl: e.target.result });
      toast.success('File attached!');
    };
    reader.readAsDataURL(file);
  };

  const getEditorStyles = () => {
    if (currentView === 'write') return { bg: '#45b4f6', color: 'white', inputColor: 'rgba(255,255,255,0.7)', toolbar: '#35a4e6' };
    if (currentView === 'attach') return { bg: '#2d2d2d', color: 'white', inputColor: 'rgba(255,255,255,0.7)', toolbar: '#1a1a1a' };
    return { bg: '#ffffff', color: '#1f2937', inputColor: '#9ca3af', toolbar: '#f9fafb' };
  };
  
  const editorStyle = getEditorStyles();

  return (
    <div style={{ display: 'flex', height: '100%', width: '100%', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      
      {/* Pane 1 Removed to prevent double sidebars */}

      {/* Pane 2: Notes List (Middle Column) */}
      <div style={{ width: '320px', backgroundColor: '#ffffff', borderRight: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        
        {/* Middle Header */}
        <div style={{ padding: '24px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f3f4f6', height: '70px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#1f2937', margin: 0 }}>All Notes</h3>
          <div style={{ display: 'flex', gap: '16px', color: '#6b7280' }}>
            <Star size={18} style={{ cursor: 'pointer' }} />
            <Search size={18} style={{ cursor: 'pointer' }} />
            <MoreHorizontal size={18} style={{ cursor: 'pointer' }} />
          </div>
        </div>
        
        {/* Notes Grid/List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {notes.map(note => (
            <div 
              key={note.id} 
              onClick={() => openNote(note)}
              style={{ 
                backgroundColor: note.color, 
                borderRadius: '8px', 
                padding: '20px', 
                color: 'white',
                cursor: 'pointer',
                minHeight: '130px',
                boxShadow: activeNoteId === note.id ? '0 0 0 3px rgba(59,130,246,0.5)' : '0 1px 3px rgba(0,0,0,0.1)',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              {note.type === 'todo' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><CheckSquare size={36} opacity={0.9} color="white"/></div>}
              
              {note.type === 'write' && (
                <div style={{ flex: 1 }}>
                   {note.content ? <div style={{ fontSize: '0.9rem', opacity: 0.95, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{note.content}</div> : <FileText size={36} opacity={0.6} style={{ margin: '15px auto', display: 'block' }}/>}
                </div>
              )}
              
              {note.type === 'attach' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><ImageIcon size={36} opacity={0.9} color="white"/></div>}
              {note.type === 'draw' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><PenTool size={36} opacity={0.9} color="white"/></div>}
              {note.type === 'audio' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><Mic size={36} opacity={0.9} color="white"/></div>}
              {note.type === 'video' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><Video size={36} opacity={0.9} color="white"/></div>}
              {note.type === 'capture' && <div style={{ display: 'flex', justifyContent: 'center', margin: '15px 0' }}><Camera size={36} opacity={0.9} color="white"/></div>}
              
              <div style={{ marginTop: 'auto' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '4px' }}>{note.title || 'Untitled Note'}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{note.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pane 3: Active Editor (Right Area) */}
      <div style={{ flex: 1, backgroundColor: editorStyle.bg, transition: 'background-color 0.3s', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        
        {currentView === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px' }}>
            
            <h1 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#000000', marginBottom: '40px' }}>Start jotting down your ideas</h1>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              {/* Row 1 */}
              <div style={{ display: 'flex', gap: '16px' }}>
                {['write', 'capture', 'todo'].map(id => {
                  const action = quickActions.find(a => a.id === id);
                  return (
                    <button
                      key={id}
                      onClick={() => handleActionClick(id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 24px',
                        backgroundColor: '#f3f4f6', border: 'none', borderRadius: '6px', minWidth: '140px',
                        color: '#1f2937', fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', transition: 'background-color 0.2s'
                      }}
                      onMouseOver={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                      onMouseOut={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                    >
                      {React.cloneElement(action.icon, { size: 18, color: '#374151' })}
                      {action.label}
                    </button>
                  )
                })}
              </div>

              {/* Row 2 */}
              <div style={{ display: 'flex', gap: '16px' }}>
                {['attach', 'draw', 'audio'].map(id => {
                  const action = quickActions.find(a => a.id === id);
                  return (
                    <button
                      key={id}
                      onClick={() => handleActionClick(id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 24px',
                        backgroundColor: '#f3f4f6', border: 'none', borderRadius: '6px', minWidth: '140px',
                        color: '#1f2937', fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', transition: 'background-color 0.2s'
                      }}
                      onMouseOver={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                      onMouseOut={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                    >
                      {React.cloneElement(action.icon, { size: 18, color: '#374151' })}
                      {action.label}
                    </button>
                  )
                })}
              </div>

              {/* Row 3 */}
              <div style={{ display: 'flex', gap: '16px' }}>
                {['video'].map(id => {
                  const action = quickActions.find(a => a.id === id);
                  return (
                    <button
                      key={id}
                      onClick={() => handleActionClick(id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 24px',
                        backgroundColor: '#f3f4f6', border: 'none', borderRadius: '6px', minWidth: '140px',
                        color: '#1f2937', fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', transition: 'background-color 0.2s'
                      }}
                      onMouseOver={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                      onMouseOut={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                    >
                      {React.cloneElement(action.icon, { size: 18, color: '#374151' })}
                      {action.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {currentView !== 'home' && (
          <>
            {/* Editor Header */}
            <div style={{ padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
              <Maximize2 size={20} color={editorStyle.inputColor} style={{ cursor: 'pointer' }} />
              <input 
                type="text" 
                placeholder="Title" 
                value={noteTitle}
                onChange={e => setNoteTitle(e.target.value)}
                style={{ 
                  flex: 1, textAlign: 'center', fontSize: '1.4rem', fontWeight: 600, 
                  border: 'none', outline: 'none', backgroundColor: 'transparent', 
                  color: editorStyle.color, padding: '0 20px' 
                }}
                autoFocus
              />
              <X size={26} color={editorStyle.color} style={{ cursor: 'pointer' }} onClick={() => setCurrentView('home')} />
            </div>

            {/* Editor Content Area */}
            <div style={{ flex: 1, padding: '0 30px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
              
              {/* Write View */}
              {currentView === 'write' && (
                <div style={{ position: 'relative', flex: 1, marginTop: '20px' }}>
                  {!noteContent && <div style={{ position: 'absolute', top: 0, left: 0, color: editorStyle.inputColor, fontSize: '1rem', pointerEvents: 'none' }}>Type "/" for Notebook AI options</div>}
                  <textarea 
                    value={noteContent}
                    onChange={e => setNoteContent(e.target.value)}
                    style={{ 
                      width: '100%', height: '100%', resize: 'none', border: 'none', outline: 'none', 
                      fontSize: '1.2rem', color: 'white', lineHeight: 1.6, padding: '0',
                      backgroundColor: 'transparent'
                    }}
                  />
                </div>
              )}

              {/* ToDo View */}
              {currentView === 'todo' && (
                <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%', padding: '40px 0' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                    {todoItems.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: '1px solid #f3f4f6' }}>
                        <input type="checkbox" checked={item.done} onChange={() => toggleTodo(idx)} style={{ width: '22px', height: '22px', cursor: 'pointer' }} />
                        <span style={{ flex: 1, fontSize: '1.2rem', color: item.done ? '#9ca3af' : '#374151', textDecoration: item.done ? 'line-through' : 'none' }}>{item.text}</span>
                        <button onClick={() => setTodoItems(todoItems.filter((_, i) => i !== idx))} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={20} /></button>
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <input 
                      type="text" 
                      placeholder="Add a new task..." 
                      value={newTodo}
                      onChange={e => setNewTodo(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addTodoItem()}
                      style={{ flex: 1, padding: '16px 20px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1.1rem', outline: 'none' }}
                    />
                    <button onClick={addTodoItem} style={{ background: '#1a5f7a', color: 'white', border: 'none', borderRadius: '8px', padding: '0 32px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '1.1rem' }}>
                      <Plus size={20} /> Add
                    </button>
                  </div>
                </div>
              )}

              {/* Attach View */}
              {currentView === 'attach' && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
                  <div 
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    style={{
                      width: '100%', maxWidth: '700px', height: '400px',
                      border: `2px dashed ${isDragging ? '#45b4f6' : '#555'}`,
                      backgroundColor: isDragging ? 'rgba(69,180,246,0.1)' : 'transparent',
                      borderRadius: '16px',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s',
                      color: 'white'
                    }}
                  >
                    {attachedFile ? (
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', padding: '32px', backgroundColor: '#444', borderRadius: '50%', marginBottom: '24px' }}>
                          {attachedFile.type.startsWith('image/') ? <ImageIcon size={64} color="#ccc" /> : <FileText size={64} color="#ccc" />}
                        </div>
                        <h3 style={{ margin: '0 0 12px 0', fontWeight: 500, fontSize: '1.5rem' }}>{attachedFile.name}</h3>
                        <button onClick={() => setAttachedFile(null)} style={{ marginTop: '20px', background: 'transparent', border: '1px solid #555', padding: '8px 24px', borderRadius: '8px', color: '#ccc', cursor: 'pointer', fontSize: '1rem' }}>
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', color: '#aaa' }}>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: 400, margin: '0 0 20px 0' }}>Choose or Drop Image</h3>
                        <span style={{ display: 'block', marginBottom: '20px', fontSize: '1rem' }}>or</span>
                        <label style={{ color: '#fff', cursor: 'pointer', fontWeight: 500, fontSize: '1.2rem' }}>
                          Choose an image to upload
                          <input type="file" style={{ display: 'none' }} onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])} />
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Draw View */}
              {currentView === 'draw' && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                  <div style={{ width: '100%', height: '100%', borderRadius: '8px', position: 'relative', overflow: 'hidden' }}>
                    <canvas 
                      ref={canvasRef}
                      width={800}
                      height={600}
                      onMouseDown={startDrawing}
                      onMouseMove={drawLine}
                      onMouseUp={endDrawing}
                      onMouseOut={endDrawing}
                      style={{ cursor: 'crosshair', width: '100%', height: '100%', backgroundColor: 'transparent' }}
                    />
                  </div>
                </div>
              )}
              
              {/* Audio/Video/Capture View */}
              {['capture', 'video', 'audio'].includes(currentView) && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
                  {currentView !== 'audio' && (
                    <div style={{ width: '100%', maxWidth: '720px', backgroundColor: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative', aspectRatio: '16/9' }}>
                      <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      {isRecording && <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', alignItems: 'center', gap: '10px', color: 'white', background: 'rgba(239,68,68,0.9)', padding: '6px 16px', borderRadius: '30px', fontSize: '1rem', fontWeight: 600 }}><span style={{ width: '10px', height: '10px', background: 'white', borderRadius: '50%', animation: 'pulse 1.5s infinite' }}></span> REC</div>}
                    </div>
                  )}
                  
                  {currentView === 'audio' && (
                    <div style={{ width: '160px', height: '160px', borderRadius: '50%', backgroundColor: isRecording ? '#fee2e2' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                      <Mic size={64} color={isRecording ? '#ef4444' : '#9ca3af'} />
                    </div>
                  )}

                  {!activeNoteId && (
                    <>
                      {currentView === 'capture' ? (
                        <button onClick={takeSnapshot} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 32px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '40px', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 600 }}>
                          <Camera size={24} /> Capture Photo
                        </button>
                      ) : (
                        <button onClick={isRecording ? stopRecording : startRecording} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 32px', background: isRecording ? '#ef4444' : '#3b82f6', color: 'white', border: 'none', borderRadius: '40px', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 600 }}>
                          {isRecording ? <><Square size={24} /> Stop Recording</> : <><Play size={24} /> Start {currentView === 'audio' ? 'Audio' : 'Video'}</>}
                        </button>
                      )}
                    </>
                  )}

                  {mediaDataUrl && (
                    <div style={{ width: '100%', maxWidth: '480px', marginTop: '24px' }}>
                      {currentView === 'audio' ? <audio src={mediaDataUrl} controls style={{ width: '100%' }} /> : (currentView === 'capture' ? <img src={mediaDataUrl} alt="Captured" style={{ width: '100%', borderRadius: '12px' }}/> : <video src={mediaDataUrl} controls style={{ width: '100%', borderRadius: '12px' }}/>)}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Editor Bottom Toolbar */}
            <div style={{ backgroundColor: editorStyle.toolbar, borderTop: `1px solid ${currentView === 'write' ? '#2fa1db' : '#e5e7eb'}`, padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '24px', color: editorStyle.inputColor }}>
                <Wand2 size={20} style={{ cursor: 'pointer' }} />
                <Type size={20} style={{ cursor: 'pointer' }} />
                <Clock size={20} style={{ cursor: 'pointer' }} />
                <Tag size={20} style={{ cursor: 'pointer' }} />
                <UserPlus size={20} style={{ cursor: 'pointer' }} />
                <Share2 size={20} style={{ cursor: 'pointer' }} />
                <MoreHorizontal size={20} style={{ cursor: 'pointer' }} />
              </div>
              
              <button onClick={handleSave} style={{ background: currentView === 'write' ? 'rgba(255,255,255,0.2)' : '#1a5f7a', color: currentView === 'write' ? 'white' : 'white', border: 'none', padding: '8px 24px', borderRadius: '6px', cursor: 'pointer', fontWeight: 500, fontSize: '1rem' }}>
                Save Note
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
