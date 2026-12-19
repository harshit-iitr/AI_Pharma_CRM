import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Plus, Trash2, Edit2, CheckSquare, Search, Calendar, User, Clock, Menu as MenuIcon } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [assignedUserId, setAssignedUserId] = useState("");

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/tasks");
      setTasks(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      const usersData = res.data || [];
      const uniqueUsers = usersData.filter((u, index, self) => 
        self.findIndex(t => t.name === u.name) === index
      );
      setUsers(uniqueUsers);
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Medium");
    setStatus("Todo");
    setAssignedUserId("");
    setEditingTask(null);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(task.due_date ? task.due_date.substring(0, 16) : "");
    setPriority(task.priority);
    setStatus(task.status);
    setAssignedUserId(task.assigned_user_id || "");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      due_date: dueDate || null,
      priority,
      status,
      assigned_user_id: assignedUserId ? parseInt(assignedUserId) : null,
    };

    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, payload);
        toast.success("Task updated successfully!");
      } else {
        await api.post("/tasks", payload);
        toast.success("Task created successfully!");
      }
      setShowModal(false);
      resetForm();
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to save task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted successfully!");
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task");
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      await api.put(`/tasks/${task.id}`, { ...task, status: newStatus });
      toast.success("Task status updated!");
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
    }
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
                          (t.description && t.description.toLowerCase().includes(search.toLowerCase()));
    const matchesPriority = filterPriority === "All" || t.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const columns = ["Todo", "In Progress", "Completed"];

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative w-full overflow-hidden transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 w-full overflow-y-auto relative z-10 flex flex-col">
        {/* Top Header */}
        <div className="w-full bg-white dark:bg-[#0b0f19]/85 border-b border-slate-150 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20">
          <button
            onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-xl transition-all"
          >
            <MenuIcon size={20} />
          </button>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2"><CheckSquare className="text-teal-500" size={24} /> Tasks</h1>
            <button
              onClick={canCreate(userRole) ? () => { resetForm(); setShowModal(true); } : undefined}
              disabled={!canCreate(userRole)}
              title={!canCreate(userRole) ? "Access Denied" : ""}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all ${canCreate(userRole) ? 'bg-gradient-brand hover:opacity-90 text-white shadow-teal-500/10' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed opacity-50'}`}
            >
              <Plus size={14} /> New Task
            </button>
        </div>

        {/* Filters */}
        <div className="p-6 md:p-8 flex-1 w-full max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-slate-900 bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 focus:ring-2 focus:ring-brand/20 focus:border-brand focus:outline-none transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-white"
              />
            </div>
            
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="text-xs font-bold text-slate-650 bg-white border border-slate-200 rounded-xl px-4 py-2.5 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-350 cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Kanban Board Columns */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {columns.map(col => {
                const columnTasks = filteredTasks.filter(t => t.status === col);
                return (
                  <div key={col} className="bg-slate-100/50 dark:bg-[#0b0f19]/35 border border-slate-100 dark:border-slate-900/60 rounded-3xl p-5 flex flex-col min-h-[500px]">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black text-slate-700 dark:text-white uppercase tracking-wider">{col}</h3>
                      <span className="bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                        {columnTasks.length}
                      </span>
                    </div>

                    <div className="space-y-4 flex-1">
                      {columnTasks.map(t => (
                        <div key={t.id} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900/40 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <span className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                                t.priority === "High" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20" :
                                t.priority === "Medium" ? "bg-amber-50 text-amber-600 dark:bg-amber-950/20" :
                                "bg-teal-50 text-teal-600 dark:bg-teal-950/20"
                              }`}>
                                {t.priority}
                              </span>
                            </div>
                            <h4 className="text-xs font-black text-slate-800 dark:text-white mt-3 leading-snug">{t.title}</h4>
                            {t.description && (
                              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium mt-1 leading-relaxed">
                                {t.description}
                              </p>
                            )}
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-50 dark:border-slate-900/20 flex flex-col gap-2">
                            <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-550 font-bold">
                              {t.due_date ? (
                                <span className="flex items-center gap-1">
                                  <Clock size={11} /> {new Date(t.due_date).toLocaleDateString()}
                                </span>
                              ) : (
                                <span>No due date</span>
                              )}

                              {t.assigned_user && (
                                <span className="flex items-center gap-1">
                                  <User size={11} /> {t.assigned_user.name}
                                </span>
                              )}
                            </div>

                            <div className="flex justify-between items-center mt-2">
                              <select
                                value={t.status}
                                onChange={(e) => handleStatusChange(t, e.target.value)}
                                className="text-[10px] font-extrabold text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-950/20 rounded-lg px-2 py-1 cursor-pointer outline-none"
                              >
                                <option value="Todo">Move to Todo</option>
                                <option value="In Progress">Move to Progress</option>
                                <option value="Completed">Move to Complete</option>
                              </select>

                              <div className="flex gap-2">
                                  <button
                                    onClick={canEdit(userRole) ? () => handleEdit(t) : undefined}
                                    disabled={!canEdit(userRole)}
                                    className={`p-1.5 rounded-lg transition-all ${canEdit(userRole) ? 'text-slate-400 hover:text-teal-600 hover:bg-slate-50 dark:hover:bg-slate-800' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`}
                                    title={canEdit(userRole) ? "Edit" : "Access Denied"}
                                  >
                                    <Edit2 size={14} />
                                  </button>
                                  <button
                                    onClick={canDelete(userRole) ? () => handleDelete(t.id) : undefined}
                                    disabled={!canDelete(userRole)}
                                    className={`p-1.5 rounded-lg transition-all ${canDelete(userRole) ? 'text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-800' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`}
                                    title={canDelete(userRole) ? "Delete" : "Access Denied"}
                                  >
                                    <Trash2 size={14} />
                                  </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {columnTasks.length === 0 && (
                        <div className="h-full border-2 border-dashed border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-center py-10">
                          <p className="text-[10px] text-slate-450 dark:text-slate-600 uppercase font-black tracking-wider">Empty Column</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Task Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0b0f19] border dark:border-slate-900 w-full max-w-lg rounded-3xl shadow-2xl p-8 relative animate-fade-in">
              <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                {editingTask ? "Edit Task Details" : "Create New Task"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Task Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                    placeholder="e.g. Schedule Shadow Analysis"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                    placeholder="Provide details about the task requirements..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Due Date</label>
                    <input
                      type="datetime-local"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Assigned Member</label>
                    <select
                      value={assignedUserId}
                      onChange={(e) => setAssignedUserId(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="">Choose Member...</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-50 dark:border-slate-900/40">
                  <button
                    type="button"
                    onClick={() => { resetForm(); setShowModal(false); }}
                    className="px-5 py-3 border border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 font-bold rounded-xl text-xs transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-brand text-white font-bold rounded-xl text-xs shadow-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                  >
                    Save Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Tasks;
