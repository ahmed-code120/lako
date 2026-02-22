import { CheckCircle2, Circle, Clock, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const LAKO_TASKS = [
  { id: 1, title: 'Discovery Phase', status: 'done', progress: 100 },
  { id: 2, title: 'Homepage Design', status: 'in-progress', progress: 75 },
  { id: 3, title: 'Mobile Responsive', status: 'in-progress', progress: 20 },
  { id: 4, title: 'Development', status: 'todo', progress: 0 },
];

const MY_TASKS = [
  { id: 101, title: 'Send brand guidelines', status: 'todo' },
  { id: 102, title: 'Approve homepage v2', status: 'todo' },
  { id: 103, title: 'Share copywriting doc', status: 'done' },
];

export function ClientTasks() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* LAKO's Tasks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">LAKO's Tasks</h3>
          <span className="text-xs text-[var(--dash-text-muted)]">Read-only</span>
        </div>
        
        <div className="space-y-3">
          {LAKO_TASKS.map((task) => (
            <div key={task.id} className="p-4 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg-card)] opacity-80">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium">{task.title}</h4>
                {task.status === 'done' ? (
                  <span className="text-xs bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full">Done</span>
                ) : task.status === 'in-progress' ? (
                  <span className="text-xs bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full">In Progress</span>
                ) : (
                  <span className="text-xs bg-gray-500/10 text-gray-500 px-2 py-0.5 rounded-full">To Do</span>
                )}
              </div>
              <div className="w-full bg-[var(--bg-secondary)] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[var(--client-accent)] h-full rounded-full transition-all duration-500" 
                  style={{ width: `${task.progress}%` }}
                />
              </div>
              <div className="text-right text-xs text-[var(--dash-text-muted)] mt-1">{task.progress}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* My Tasks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">My Tasks</h3>
          <Button variant="ghost" size="sm" className="text-[var(--client-accent)] hover:text-[var(--client-accent)] hover:bg-[var(--client-accent)]/10">
            <Plus className="w-4 h-4 mr-1" /> Add Task
          </Button>
        </div>

        <div className="space-y-3">
          {MY_TASKS.map((task) => (
            <div key={task.id} className="p-4 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg-card)] hover:border-[var(--client-accent)]/50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <button className={cn(
                  "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                  task.status === 'done' 
                    ? "bg-[var(--client-accent)] border-[var(--client-accent)] text-white" 
                    : "border-[var(--dash-text-muted)] group-hover:border-[var(--client-accent)]"
                )}>
                  {task.status === 'done' && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
                <span className={cn(
                  "font-medium transition-all",
                  task.status === 'done' ? "text-[var(--dash-text-muted)] line-through" : ""
                )}>
                  {task.title}
                </span>
              </div>
            </div>
          ))}
          
          <button className="w-full py-3 border border-dashed border-[var(--dash-border)] rounded-xl text-[var(--dash-text-muted)] hover:text-[var(--client-accent)] hover:border-[var(--client-accent)]/50 transition-all text-sm flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Add new task
          </button>
        </div>
      </div>
    </div>
  );
}
