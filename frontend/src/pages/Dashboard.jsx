import { Filter, Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Analytics from '../components/Analytics';
import KanbanBoard from '../components/KanbanBoard';
import TaskModal from '../components/TaskModal';
import api from '../services/api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterPriority, setFilterPriority] = useState('All');

  const fetchData = async () => {
    try {
      const [tasksRes, analyticsRes, suggestRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/tasks/analytics'),
        api.get('/tasks/suggestions')
      ]);
      setTasks(tasksRes.data);
      setAnalytics(analyticsRes.data);
      setSuggestions(suggestRes.data.suggestions || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error("Failed to load dashboard data");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, []);

  const handleCreateOrUpdateTask = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
        toast.success("Task updated successfully");
      } else {
        await api.post('/tasks', taskData);
        toast.success("Task created successfully");
      }
      setIsModalOpen(false);
      setEditingTask(null);
      fetchData();
    } catch (error) {
      console.error('Error saving task:', error);
      toast.error(error.response?.data?.message || "Failed to save task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${taskId}`);
        toast.success("Task deleted successfully");
        fetchData();
      } catch (error) {
        console.error('Error deleting task:', error);
        toast.error("Failed to delete task");
      }
    }
  };

  const filteredTasks = tasks.filter(task => 
    filterPriority === 'All' ? true : task.priority === filterPriority
  );

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your tasks efficiently.</p>
        </div>
        <button 
          onClick={() => { setEditingTask(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>New Task</span>
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 p-4 rounded-xl mb-6 flex gap-3 items-start">
          <Sparkles className="w-5 h-5 text-blue-500 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-700 dark:text-blue-400">AI Assistant</h4>
            <p className="text-sm text-muted-foreground mt-1">{suggestions[0]}</p>
          </div>
        </div>
      )}

      <Analytics analyticsData={analytics} />

      <div className="mt-8 flex justify-between items-center">
        <h2 className="text-xl font-bold">Task Board</h2>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select 
            className="bg-transparent border border-border rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>
      </div>

      <KanbanBoard 
        tasks={filteredTasks} 
        setTasks={(newTasks) => {
          setTasks(prev => {
            const currentIds = newTasks.map(t => t._id);
            return prev.map(t => currentIds.includes(t._id) ? newTasks.find(n => n._id === t._id) : t);
          });
          if(analytics) {
             const currentIds = newTasks.map(t => t._id);
             const comp = tasks.map(t => currentIds.includes(t._id) ? newTasks.find(n => n._id === t._id) : t).filter(t => t.status==='Completed').length;
             const inProg = tasks.map(t => currentIds.includes(t._id) ? newTasks.find(n => n._id === t._id) : t).filter(t => t.status==='In Progress').length;
             const pend = tasks.map(t => currentIds.includes(t._id) ? newTasks.find(n => n._id === t._id) : t).filter(t => t.status==='Pending').length;
             setAnalytics({...analytics, completed: comp, inProgress: inProg, pending: pend});
          }
        }}
        onEditTask={(task) => { setEditingTask(task); setIsModalOpen(true); }}
        onDeleteTask={handleDeleteTask}
      />

      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdateTask}
        editingTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;
