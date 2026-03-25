import { Draggable } from '@hello-pangea/dnd';
import { Edit2, Trash2, Clock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const priorityColors = {
  High: 'text-red-500 bg-red-500/10 border-red-500/20',
  Medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
  Low: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
};

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-card p-4 rounded-xl border mb-3 transition-all ${
            snapshot.isDragging ? 'shadow-lg border-blue-500 rotate-2' : 'border-border shadow-sm hover:shadow-md'
          }`}
          style={{...provided.draggableProps.style}}
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-foreground line-clamp-1">{task.title}</h4>
            <div className="flex gap-1 ml-2">
              <button 
                onClick={() => onEdit(task)}
                className="p-1 text-muted-foreground hover:text-blue-500 transition-colors cursor-pointer"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => onDelete(task._id)}
                className="p-1 text-muted-foreground hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground text-opacity-80 line-clamp-2 mb-4">
            {task.description || "No description provided."}
          </p>
          
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
            <span className={`px-2 py-1 rounded-md border ${priorityColors[task.priority]}`}>
              {task.priority} Priority
            </span>
            
            {task.dueDate && (
              <span className={`flex items-center gap-1 ${new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'text-red-500' : 'text-muted-foreground'}`}>
                <Clock className="w-3.5 h-3.5" />
                {format(new Date(task.dueDate), 'MMM dd, yyyy')}
              </span>
            )}
            
            {task.status === 'Completed' && (
               <span className="flex items-center gap-1 text-green-500">
                 <CheckCircle className="w-4 h-4" />
               </span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
