import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Calendar, User, FileText, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/lib/utils';

// Schema for project creation
const projectSchema = z.object({
  name: z.string().min(3, "Project name is required"),
  userId: z.string().min(1, "Client is required"),
  plan: z.string().min(1, "Plan is required"),
  dueDate: z.string().optional(),
  status: z.string().min(1, "Status is required"), // Made required
  notes: z.string().optional(),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

interface Client {
  id: string;
  name: string;
  email: string;
}

export default function AdminProjects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoadingClients, setIsLoadingClients] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      status: 'active',
      plan: 'Starter'
    }
  });

  useEffect(() => {
    if (isModalOpen) {
      fetchClients();
    }
  }, [isModalOpen]);

  const fetchClients = async () => {
    setIsLoadingClients(true);
    try {
      const res = await fetch('/api/admin/clients');
      if (res.ok) {
        const data = await res.json();
        setClients(data);
      }
    } catch (error) {
      console.error("Failed to fetch clients", error);
    } finally {
      setIsLoadingClients(false);
    }
  };

  const onSubmit = async (data: ProjectFormValues) => {
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) throw new Error("Failed to create project");
      
      // Success
      setIsModalOpen(false);
      reset();
      // Ideally refresh project list here
      alert("Project created successfully! Email notification sent.");
    } catch (error) {
      console.error(error);
      alert("Error creating project");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display">Projects</h1>
          <p className="text-[var(--dash-text-muted)]">Manage all client projects</p>
        </div>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[var(--admin-accent)] hover:bg-[var(--admin-accent)]/90 gap-2 shadow-[var(--admin-accent-glow)]"
        >
          <Plus className="w-4 h-4" /> Create Project
        </Button>
      </div>

      {/* Kanban Board Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Discovery', 'In Progress', 'Completed'].map((status) => (
          <div key={status} className="bg-[var(--bg-secondary)]/30 rounded-xl p-4 border border-[var(--border)] min-h-[400px]">
            <h3 className="font-semibold mb-4 flex items-center justify-between">
              {status}
              <span className="text-xs bg-[var(--bg-secondary)] px-2 py-1 rounded-full text-[var(--dash-text-muted)]">0</span>
            </h3>
            <div className="text-center text-[var(--dash-text-muted)] text-sm py-10">
              No projects in this stage
            </div>
          </div>
        ))}
      </div>

      {/* Create Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[var(--dash-bg-card)] border border-[var(--border)] rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-6 border-b border-[var(--border)] flex items-center justify-between">
                <h2 className="text-xl font-bold">Create New Project</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-[var(--dash-text-muted)] hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Project Name</label>
                  <Input {...register('name')} placeholder="e.g. TechFlow Website Redesign" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Assign Client</label>
                    <select 
                      {...register('userId')}
                      className="w-full h-10 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]"
                    >
                      <option value="">Select Client</option>
                      {clients.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                      ))}
                    </select>
                    {errors.userId && <p className="text-red-500 text-xs mt-1">{errors.userId.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Plan</label>
                    <select 
                      {...register('plan')}
                      className="w-full h-10 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]"
                    >
                      <option value="Starter">Starter</option>
                      <option value="Growth">Growth</option>
                      <option value="Elite">Elite</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Due Date</label>
                    <div className="relative">
                      <Input type="date" {...register('dueDate')} className="pl-10" />
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--dash-text-muted)]" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Initial Status</label>
                    <select 
                      {...register('status')}
                      className="w-full h-10 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Notes</label>
                  <textarea 
                    {...register('notes')}
                    className="w-full h-24 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)] resize-none"
                    placeholder="Internal notes about this project..."
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-[var(--admin-accent)] hover:bg-[var(--admin-accent)]/90"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Project'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
