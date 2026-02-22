import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { MessageSquare, CheckSquare, FileText, Video, LayoutDashboard } from 'lucide-react';
import { ClientChat } from '@/components/dashboard/client/ClientChat';
import { ClientTasks } from '@/components/dashboard/client/ClientTasks';
import { ClientFiles } from '@/components/dashboard/client/ClientFiles';
import { ClientCalls } from '@/components/dashboard/client/ClientCalls';

export default function ClientProjectOS() {
  const [activeTab, setActiveTab] = useState('chat');

  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'files', label: 'Files', icon: FileText },
    { id: 'calls', label: 'Calls', icon: Video },
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  ];

  return (
    <div className="space-y-6">
      {/* Project Header */}
      <div className="bg-[var(--dash-bg-card)] border border-[var(--dash-border)] rounded-xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold font-display flex items-center gap-3">
              TechFlow Website Redesign
              <span className="text-xs font-sans font-medium bg-[var(--client-accent)]/10 text-[var(--client-accent)] px-2 py-1 rounded-full border border-[var(--client-accent)]/20">
                IN PROGRESS
              </span>
            </h1>
            <p className="text-[var(--dash-text-muted)] text-sm mt-1">
              Elite Plan • Started Jan 10 • Due Feb 28 • <span className="text-white">18 days left</span>
            </p>
          </div>
          <div className="w-full md:w-64">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[var(--dash-text-muted)]">Overall Progress</span>
              <span className="font-medium text-[var(--client-accent)]">64%</span>
            </div>
            <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '64%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-[var(--client-accent)] rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 border-b border-[var(--dash-border)]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative px-4 py-3 text-sm font-medium transition-colors flex items-center gap-2",
                activeTab === tab.id ? "text-white" : "text-[var(--dash-text-muted)] hover:text-white"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--client-accent)]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'chat' && <ClientChat />}
            {activeTab === 'tasks' && <ClientTasks />}
            {activeTab === 'files' && <ClientFiles />}
            {activeTab === 'calls' && <ClientCalls />}
            {activeTab === 'overview' && (
              <div className="text-center py-20 text-[var(--dash-text-muted)]">
                Overview Content (Timeline & Activity)
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
