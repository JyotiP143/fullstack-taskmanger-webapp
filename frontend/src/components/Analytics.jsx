import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const Analytics = ({ analyticsData }) => {
  if (!analyticsData) return null;

  const data = [
    { name: 'Completed', value: analyticsData.completed, color: '#10b981' },
    { name: 'In Progress', value: analyticsData.inProgress, color: '#3b82f6' },
    { name: 'Pending', value: analyticsData.pending, color: '#f59e0b' },
  ].filter(item => item.value > 0);

  return (
    <div className="bg-card p-4 md:p-6 rounded-xl border border-border mt-6">
      <h3 className="text-lg font-semibold mb-4">Task Analytics</h3>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="w-full md:w-1/2 h-[220px]">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--popover)', borderColor: 'var(--border)', color: 'var(--popover-foreground)', borderRadius: '0.5rem' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground border border-dashed border-border rounded-lg">
              No task data available
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4 w-full md:w-1/2">
          <div className="bg-muted/50 p-4 rounded-lg text-center flex flex-col justify-center">
            <p className="text-3xl font-bold">{analyticsData.total}</p>
            <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
          </div>
          <div className="bg-green-500/10 p-4 rounded-lg text-center flex flex-col justify-center">
            <p className="text-3xl font-bold text-green-600 dark:text-green-500">{analyticsData.completed}</p>
            <p className="text-sm font-medium text-muted-foreground">Completed</p>
          </div>
          <div className="bg-blue-500/10 p-4 rounded-lg text-center flex flex-col justify-center">
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-500">{analyticsData.inProgress}</p>
            <p className="text-sm font-medium text-muted-foreground">In Progress</p>
          </div>
          <div className="bg-amber-500/10 p-4 rounded-lg text-center flex flex-col justify-center">
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-500">{analyticsData.pending}</p>
            <p className="text-sm font-medium text-muted-foreground">Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
