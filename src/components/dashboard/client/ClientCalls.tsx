import { Video, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ClientCalls() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center max-w-2xl mx-auto">
      <div className="w-20 h-20 rounded-full bg-[var(--client-accent)]/10 flex items-center justify-center mb-6 text-[var(--client-accent)]">
        <Video className="w-10 h-10" />
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Ready to connect with LAKO?</h2>
      <p className="text-[var(--dash-text-muted)] mb-8 text-lg">
        Schedule or start a live call with your project team — screen share, discuss revisions, or walk through deliverables.
      </p>
      
      <div className="flex gap-4">
        <Button variant="outline" size="lg" className="h-12 px-6">
          <Calendar className="w-4 h-4 mr-2" /> Schedule a Call
        </Button>
        <Button size="lg" className="h-12 px-6 bg-[var(--client-accent)] hover:bg-[var(--client-accent)]/90 shadow-[var(--client-accent-glow)]">
          <Video className="w-4 h-4 mr-2" /> Start Call Now
        </Button>
      </div>
      
      <div className="mt-12 p-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-sm text-[var(--dash-text-muted)]">
        Upcoming: <span className="text-white font-medium">Friday Feb 28 — 3:00 PM (Design Review)</span>
      </div>
    </div>
  );
}
