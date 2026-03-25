import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import api from '../services/api';

const KanbanBoard = ({ tasks, setTasks, onEditTask, onDeleteTask }) => {
  const columns = ['Pending', 'In Progress', 'Completed'];

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    
    const { source, destination, draggableId } = result;
    
    if (source.droppableId !== destination.droppableId) {
      const newStatus = destination.droppableId;
      
      const updatedTasks = tasks.map(task => {
        if (task._id === draggableId) {
          return { ...task, status: newStatus };
        }
        return task;
      });
      
      setTasks(updatedTasks);
      
      try {
        await api.put(`/tasks/${draggableId}/status`, { status: newStatus });
      } catch (error) {
        console.error("Failed to update task status", error);
      }
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6">
        {columns.map(columnId => {
          const columnTasks = tasks.filter(task => task.status === columnId);
          
          return (
            <div key={columnId} className="bg-secondary/30 p-4 rounded-xl flex flex-col h-[calc(100vh-280px)] min-h-[400px]">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-border/50">
                <h3 className="font-semibold text-lg">{columnId}</h3>
                <span className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded-full font-bold">
                  {columnTasks.length}
                </span>
              </div>
              
              <Droppable droppableId={columnId}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 overflow-y-auto pr-1 transition-colors ${snapshot.isDraggingOver ? 'bg-secondary/50 rounded-lg p-2' : ''}`}
                  >
                    {columnTasks.map((task, index) => (
                      <TaskCard 
                        key={task._id} 
                        task={task} 
                        index={index} 
                        onEdit={onEditTask}
                        onDelete={onDeleteTask}
                      />
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
