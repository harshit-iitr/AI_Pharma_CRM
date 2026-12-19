import React, { useState, useEffect } from 'react';

export default function TaskGrid({ activeProject }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (activeProject) {
      const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
      fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${activeProject}/tasks`, {
        headers: {
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      })
        .then(res => res.json())
        .then(data => setTasks(Array.isArray(data) ? data : []))
        .catch(err => {
          console.error(err);
          setTasks([]);
        });
    }
  }, [activeProject]);

  return (
    <div className="ms-erp-datagrid-container">
      <table className="ms-erp-datagrid">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map(task => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td className="ms-erp-td-primary">{task.title}</td>
                <td>
                  <span className={`ms-erp-badge status-${task.stage?.toLowerCase().replace(' ', '-') || 'todo'}`}>
                    {task.stage || 'todo'}
                  </span>
                </td>
                <td>{task.assignee || 'Unassigned'}</td>
                <td>{task.date || 'No Date'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                No work items found for {activeProject}.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
