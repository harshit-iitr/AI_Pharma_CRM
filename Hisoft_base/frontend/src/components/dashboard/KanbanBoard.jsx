import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function KanbanBoard({ activeProject }) {
  const [tasks, setTasks] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'Normal', assignee: '', date: '' });
  
  const getAuthHeaders = () => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  };

  useEffect(() => {
    if (activeProject) {
      fetchTasks();
    }
  }, [activeProject]);

  const fetchTasks = () => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${activeProject}/tasks`, {
      headers: getAuthHeaders()
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setTasks(data);
        } else {
          console.warn("Tasks response is not an array:", data);
          setTasks([]);
        }
      })
      .catch(err => {
        console.error("Failed to load tasks", err);
        setTasks([]);
      });
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    const task = safeTasks.find(t => t.id.toString() === taskId);
    
    if (task && task.stage !== targetStage) {
      // Optimistic UI update
      setTasks(prev => (Array.isArray(prev) ? prev : []).map(t => t.id.toString() === taskId ? { ...t, stage: targetStage } : t));
      
      // Update backend
      fetch(`${import.meta.env.VITE_API_BASE_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ stage: targetStage })
      }).then(res => {
        if(res.ok) {
          toast.success("Task moved successfully!");
        } else {
          throw new Error("Failed");
        }
      }).catch(err => {
        console.error("Failed to update task stage", err);
        toast.error("Failed to move task. Reverting...");
        fetchTasks(); // Revert on failure
      });
    }
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    
    fetch(`${import.meta.env.VITE_API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        project_name: activeProject,
        title: newTask.title,
        priority: newTask.priority,
        assignee: newTask.assignee,
        date: newTask.date,
        stage: 'todo'
      })
    })
    .then(res => res.json())
    .then(data => {
      if(data && data.id) {
        setTasks(prev => [...(Array.isArray(prev) ? prev : []), data]);
        setShowTaskModal(false);
        setNewTask({ title: '', priority: 'Normal', assignee: '', date: '' });
        toast.success("Task created successfully!");
      } else {
        toast.error(data?.message || "Failed to create task");
      }
    })
    .catch(err => {
      console.error(err);
      toast.error("Failed to create task");
    });
  };

  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'In Progress', title: 'In Progress' },
    { id: 'Review', title: 'In Review' },
    { id: 'done', title: 'Done' }
  ];

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button onClick={() => setShowTaskModal(true)} className="ms-btn-fluent ms-btn-fluent-primary">
          + Add Kanban Task
        </button>
      </div>
      
      <div className="ms-erp-kanban-container" style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '20px', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
        {columns.map(col => (
          <div 
            key={col.id} 
            className="ms-erp-panel ms-erp-kanban-col"
            style={{ flex: '1 0 auto', minWidth: '85vw', maxWidth: '320px', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', scrollSnapAlign: 'center' }}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="ms-erp-panel-header">
              <h3 style={{ margin: 0, fontSize: '16px', color: '#374151' }}>{col.title}</h3>
            </div>
            <div className="ms-erp-panel-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {safeTasks.filter(t => t.stage?.toLowerCase() === col.id.toLowerCase() || (col.id === 'todo' && (!t.stage || t.stage === 'todo'))).map(task => (
                  <div 
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    style={{ 
                      backgroundColor: 'white', 
                      padding: '16px', 
                      borderRadius: '8px', 
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                      border: '1px solid #e5e7eb',
                      cursor: 'grab',
                      userSelect: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1f2937', lineHeight: '1.4' }}>{task.title}</span>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ 
                          padding: '2px 8px', 
                          borderRadius: '12px', 
                          fontSize: '0.75rem', 
                          fontWeight: 500,
                          backgroundColor: task.priority === 'High' ? '#fee2e2' : task.priority === 'Medium' ? '#fef3c7' : '#e0e7ff',
                          color: task.priority === 'High' ? '#dc2626' : task.priority === 'Medium' ? '#d97706' : '#4f46e5'
                        }}>
                          {task.priority || 'Normal'}
                        </span>
                        {task.date && <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{task.date}</span>}
                      </div>
                      
                      <div style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '50%', 
                        backgroundColor: '#3b82f6', 
                        color: 'white', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '0.75rem', 
                        fontWeight: 'bold' 
                      }} title={task.assignee || 'Unassigned'}>
                        {task.assignee ? task.assignee.charAt(0).toUpperCase() : 'U'}
                      </div>
                    </div>
                  </div>
                ))}
              {safeTasks.filter(t => t.stage === col.id || (col.id === 'todo' && !t.stage)).length === 0 && (
                <div style={{ textAlign: 'center', padding: '20px', color: '#9ca3af', fontSize: '14px' }}>
                  Drag tasks here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showTaskModal && (
        <div className="ms-erp-drawer-overlay" onClick={() => setShowTaskModal(false)}>
          <div className="ms-erp-drawer" onClick={e => e.stopPropagation()}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-dark)' }}>Add New Task</h3>
              <button onClick={() => setShowTaskModal(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--text-light)' }}>&times;</button>
            </div>
            
            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Task Title</label>
                  <input type="text" required value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.95rem' }} placeholder="e.g. Design Database Schema" />
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Priority</label>
                  <select value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.95rem' }}>
                    <option value="Normal">Normal</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Assignee</label>
                  <input type="text" value={newTask.assignee} onChange={e => setNewTask({...newTask, assignee: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.95rem' }} placeholder="e.g. Rahul" />
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Due Date</label>
                  <input type="date" value={newTask.date} onChange={e => setNewTask({...newTask, date: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.95rem' }} />
                </div>
                
                <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                  <button type="submit" className="ms-btn-fluent ms-btn-fluent-primary" style={{ flex: 1, justifyContent: 'center' }}>Create Task</button>
                  <button type="button" onClick={() => setShowTaskModal(false)} className="ms-btn-fluent" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
