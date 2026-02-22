import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUp, 
  Users, 
  Folder, 
  DollarSign, 
  ShoppingBag, 
  Activity, 
  Clock, 
  Plus, 
  Send, 
  FileText,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  Cpu,
  Zap,
  Globe,
  Server
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const monthlyRevenue = [
  { name: 'Aug', revenue: 4000 },
  { name: 'Sep', revenue: 7000 },
  { name: 'Oct', revenue: 5000 },
  { name: 'Nov', revenue: 12000 },
  { name: 'Dec', revenue: 15000 },
  { name: 'Jan', revenue: 18400 },
];

const weeklyRevenue = [
  { name: 'W1', revenue: 2500 },
  { name: 'W2', revenue: 3800 },
  { name: 'W3', revenue: 4200 },
  { name: 'W4', revenue: 7900 },
];

const projectStatusData = [
  { name: 'DISCOVERY', value: 4, color: '#3B82F6' },
  { name: 'DESIGN', value: 6, color: '#8B5CF6' },
  { name: 'DEV', value: 3, color: '#EAB308' },
  { name: 'REVIEW', value: 2, color: '#F97316' },
];

const recentActivity = [
  { id: 1, user: 'Sarah Connor', action: 'PURCHASED', target: 'UI_KIT_PRO_V2', time: '00:02:00', icon: ShoppingBag, color: 'text-green-500' },
  { id: 2, user: 'TechFlow Inc.', action: 'COMMENTED', target: 'HOMEPAGE_DESIGN', time: '00:15:00', icon: FileText, color: 'text-blue-500' },
  { id: 3, user: 'SYSTEM', action: 'ALERT', target: 'HIGH_LOAD_DETECTED', time: '01:00:00', icon: AlertCircle, color: 'text-red-500' },
  { id: 4, user: 'Mike Ross', action: 'SIGNED', target: 'CONTRACT_WEB_DEV', time: '02:00:00', icon: CheckCircle2, color: 'text-purple-500' },
];

const topClients = [
  { id: 1, name: 'Cyberdyne Systems', project: 'AI_INTERFACE', value: '$12,500', status: 'ACTIVE' },
  { id: 2, name: 'Massive Dynamic', project: 'REBRANDING', value: '$8,200', status: 'ACTIVE' },
  { id: 3, name: 'Wayne Enterprises', project: 'SEC_DASHBOARD', value: '$15,000', status: 'PENDING' },
  { id: 4, name: 'Stark Industries', project: 'CONSULTING', value: '$5,000', status: 'COMPLETED' },
];

export default function AdminOverview() {
  const [revenuePeriod, setRevenuePeriod] = useState<'monthly' | 'weekly'>('monthly');
  const revenueData = revenuePeriod === 'monthly' ? monthlyRevenue : weeklyRevenue;

  return (
    <div className="space-y-8 pb-8 font-mono">
      {/* Header Section */}
      <div className="flex items-end justify-between border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-red-500 mb-2 tracking-widest uppercase">
            <Activity className="w-3 h-3" />
            System_Monitor_v4.2
          </div>
          <h1 className="text-3xl font-bold tracking-tighter text-white">COMMAND_CENTER</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-white/10 bg-black hover:bg-white/5 text-xs font-mono tracking-wider h-9">
            <Clock className="w-3 h-3" /> HISTORY_LOG
          </Button>
          <Button className="bg-red-600 hover:bg-red-700 text-white gap-2 shadow-[0_0_20px_rgba(220,38,38,0.4)] border border-red-500/50 text-xs font-mono tracking-wider h-9 rounded-sm">
            <Plus className="w-3 h-3" /> INIT_PROJECT
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'TOTAL_CLIENTS', value: '47', trend: '+5', icon: Users },
          { label: 'ACTIVE_NODES', value: '15', trend: '+3', icon: Server },
          { label: 'REVENUE_STREAM', value: '$18,400', trend: '+22%', icon: DollarSign },
          { label: 'ASSETS_DEPLOYED', value: '89', trend: '+14', icon: Zap },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-black border border-white/10 p-5 relative overflow-hidden group hover:border-red-900/50 transition-colors"
          >
            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
              <div className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_10px_rgba(220,38,38,1)]" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 text-[10px] tracking-widest uppercase">{stat.label}</span>
              <stat.icon className="w-4 h-4 text-gray-600 group-hover:text-red-500 transition-colors" />
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold tracking-tighter text-white group-hover:text-red-50 transition-colors">{stat.value}</span>
              <span className="text-[10px] text-green-500 flex items-center gap-1 bg-green-900/10 px-1.5 py-0.5 rounded border border-green-900/20">
                <ArrowUp className="w-2 h-2" /> {stat.trend}
              </span>
            </div>
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-black border border-white/10 p-6 relative">
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-500" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-500" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-500" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-500" />
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-bold tracking-widest flex items-center gap-2 text-gray-300">
              <Activity className="w-4 h-4 text-red-600" /> 
              REVENUE_ANALYTICS
            </h3>
            <div className="flex bg-white/5 rounded-sm p-0.5 border border-white/10">
              <button 
                onClick={() => setRevenuePeriod('monthly')}
                className={cn(
                  "text-[10px] px-3 py-1 rounded-sm transition-all font-mono",
                  revenuePeriod === 'monthly' ? "bg-red-900/20 text-red-500 border border-red-900/50" : "text-gray-500 hover:text-white"
                )}
              >
                MONTHLY
              </button>
              <button 
                onClick={() => setRevenuePeriod('weekly')}
                className={cn(
                  "text-[10px] px-3 py-1 rounded-sm transition-all font-mono",
                  revenuePeriod === 'weekly' ? "bg-red-900/20 text-red-500 border border-red-900/50" : "text-gray-500 hover:text-white"
                )}
              >
                WEEKLY
              </button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#444" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} fontFamily="monospace" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(220,38,38,0.3)', borderRadius: '0px' }}
                  itemStyle={{ color: '#fff', fontFamily: 'monospace', fontSize: '12px' }}
                  formatter={(value: number) => [`$${value}`, 'REVENUE']}
                  cursor={{ stroke: '#DC2626', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#DC2626" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-black border border-white/10 p-6 relative">
          <div className="absolute top-0 right-0 w-16 h-1 bg-red-600/20" />
          <h3 className="text-sm font-bold tracking-widest mb-8 flex items-center gap-2 text-gray-300">
            <Clock className="w-4 h-4 text-red-600" />
            SYSTEM_LOGS
          </h3>
          <div className="space-y-6">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex gap-4 relative group">
                <div className="absolute left-[11px] top-8 bottom-[-24px] w-px bg-white/5 last:hidden group-hover:bg-red-900/30 transition-colors" />
                <div className={cn("w-6 h-6 rounded-sm flex items-center justify-center shrink-0 bg-black border border-white/10 group-hover:border-red-500/50 transition-colors", item.color)}>
                  <item.icon className="w-3 h-3" />
                </div>
                <div>
                  <p className="text-xs leading-relaxed">
                    <span className="font-bold text-gray-300">{item.user}</span>{' '}
                    <span className="text-gray-600 text-[10px] uppercase tracking-wider">[{item.action}]</span>{' '}
                    <span className="text-red-400/80">{item.target}</span>
                  </p>
                  <span className="text-[10px] text-gray-700 font-mono">T-{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full mt-8 text-[10px] text-gray-600 hover:text-red-500 hover:bg-transparent tracking-widest border-t border-white/5 pt-4 rounded-none h-auto">
            VIEW_FULL_LOGS &rarr;
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Project Status Board */}
        <div className="bg-black border border-white/10 p-6">
          <h3 className="text-sm font-bold tracking-widest mb-6 text-gray-300">PROJECT_STATUS_MATRIX</h3>
          <div className="space-y-5">
            {projectStatusData.map((status) => (
              <div key={status.name} className="space-y-2 group">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400 group-hover:text-white transition-colors">{status.name}</span>
                  <span className="text-gray-600">{status.value} NODES</span>
                </div>
                <div className="h-1 bg-white/5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(status.value / 15) * 100}%` }}
                    transition={{ duration: 1 }}
                    className="h-full relative"
                    style={{ backgroundColor: status.color }}
                  >
                     <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Clients */}
        <div className="bg-black border border-white/10 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold tracking-widest text-gray-300">KEY_ACCOUNTS</h3>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-gray-600 hover:text-white">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-2">
            {topClients.map((client) => (
              <div key={client.id} className="flex items-center justify-between p-3 border border-transparent hover:border-white/10 hover:bg-white/5 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-black border border-white/10 flex items-center justify-center font-bold text-[10px] text-gray-500 group-hover:text-red-500 group-hover:border-red-900/30 transition-colors">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-300 group-hover:text-white">{client.name}</div>
                    <div className="text-[10px] text-gray-600 font-mono">{client.project}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs font-bold text-gray-400">{client.value}</div>
                  <div className={cn(
                    "text-[9px] uppercase tracking-widest",
                    client.status === 'ACTIVE' ? "text-green-500" : 
                    client.status === 'PENDING' ? "text-yellow-500" : "text-gray-600"
                  )}>
                    {client.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'DEPLOY_TEMPLATE', icon: Plus },
          { label: 'BROADCAST_MSG', icon: Send },
          { label: 'GEN_REPORT', icon: FileText },
          { label: 'SYS_CONFIG', icon: Cpu },
        ].map((action, i) => (
          <Button key={i} variant="outline" className="h-12 border-white/10 bg-black hover:bg-red-950/10 hover:border-red-900/30 hover:text-red-400 transition-all group rounded-sm">
            <action.icon className="w-3 h-3 mr-2 text-gray-600 group-hover:text-red-500 transition-colors" />
            <span className="text-[10px] tracking-widest font-mono">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
