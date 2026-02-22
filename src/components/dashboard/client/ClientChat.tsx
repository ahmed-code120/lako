import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Paperclip, Send, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOCK_MESSAGES = [
  { id: 1, sender: 'LAKO', text: 'Good morning! Quick update on the homepage — wireframes are done. Sending the Figma link now.', time: '10:30 AM', isMe: false },
  { id: 2, sender: 'LAKO', text: '', file: { name: 'homepage-wireframes-v2.fig', size: '4.2MB' }, time: '10:31 AM', isMe: false },
  { id: 3, sender: 'Sarah', text: 'Thanks! Will review today and leave comments by EOD. 🙌', time: '10:45 AM', isMe: true },
];

export function ClientChat() {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: 'Sarah',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    }]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[600px] bg-[var(--dash-bg-card)] border border-[var(--dash-border)] rounded-xl overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="text-center text-xs text-[var(--dash-text-muted)] my-4">Feb 22, 2026</div>
        
        {messages.map((msg) => (
          <div key={msg.id} className={cn("flex gap-3", msg.isMe ? "flex-row-reverse" : "")}>
            {!msg.isMe && (
              <div className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center text-xs font-bold shrink-0">
                L
              </div>
            )}
            
            <div className={cn("max-w-[70%]", msg.isMe ? "items-end" : "items-start")}>
              {msg.text && (
                <div className={cn(
                  "p-3 rounded-2xl text-sm",
                  msg.isMe 
                    ? "bg-[var(--client-accent)] text-white rounded-tr-none" 
                    : "bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--dash-text-primary)] rounded-tl-none"
                )}>
                  {msg.text}
                </div>
              )}
              
              {msg.file && (
                <div className={cn(
                  "p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] flex items-center gap-3 mt-1",
                  msg.isMe ? "bg-[var(--client-accent)]/10 border-[var(--client-accent)]/20" : ""
                )}>
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                    <Paperclip className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{msg.file.name}</div>
                    <div className="text-xs text-[var(--dash-text-muted)]">{msg.file.size}</div>
                  </div>
                </div>
              )}
              
              <div className={cn("text-[10px] text-[var(--dash-text-muted)] mt-1", msg.isMe ? "text-right" : "")}>
                {msg.sender} • {msg.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-[var(--dash-border)] bg-[var(--dash-bg-base)]">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="shrink-0">
            <Paperclip className="w-4 h-4" />
          </Button>
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..." 
            className="flex-1"
          />
          <Button onClick={handleSend} className="shrink-0 bg-[var(--client-accent)] hover:bg-[var(--client-accent)]/90">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
