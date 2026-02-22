import { FileIcon, Download, Upload, Trash2, FileImage, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DELIVERABLES = [
  { id: 1, name: 'homepage-wireframe-v2.fig', size: '4.2 MB', date: 'Jan 22', type: 'figma' },
  { id: 2, name: 'mobile-designs-v1.fig', size: '2.8 MB', date: 'Jan 20', type: 'figma' },
  { id: 3, name: 'brand-guidelines-v1.pdf', size: '1.1 MB', date: 'Jan 18', type: 'pdf' },
];

const UPLOADS = [
  { id: 1, name: 'logo-files.zip', size: '12 MB', type: 'zip' },
  { id: 2, name: 'brand-refs.jpg', size: '3.4 MB', type: 'image' },
];

export function ClientFiles() {
  return (
    <div className="space-y-8">
      {/* Deliverables */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--client-accent)]"></span>
          LAKO's Deliverables
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {DELIVERABLES.map((file) => (
            <div key={file.id} className="group p-4 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg-card)] hover:bg-[var(--dash-bg-card-hover)] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--client-accent)]">
                  {file.type === 'image' ? <FileImage /> : <FileText />}
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
              <div className="mb-1 font-medium truncate" title={file.name}>{file.name}</div>
              <div className="flex justify-between text-xs text-[var(--dash-text-muted)]">
                <span>{file.size}</span>
                <span>{file.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My Uploads */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">My Uploads</h3>
          <Button size="sm" className="bg-[var(--client-accent)] hover:bg-[var(--client-accent)]/90">
            <Upload className="w-4 h-4 mr-2" /> Upload Files
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {UPLOADS.map((file) => (
            <div key={file.id} className="group p-4 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg-card)] hover:bg-[var(--dash-bg-card-hover)] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--dash-text-muted)]">
                  <FileIcon />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="mb-1 font-medium truncate" title={file.name}>{file.name}</div>
              <div className="text-xs text-[var(--dash-text-muted)]">{file.size}</div>
            </div>
          ))}
          
          <div className="border-2 border-dashed border-[var(--dash-border)] rounded-xl flex flex-col items-center justify-center p-6 text-[var(--dash-text-muted)] hover:border-[var(--client-accent)] hover:text-[var(--client-accent)] transition-colors cursor-pointer min-h-[140px]">
            <Upload className="w-8 h-8 mb-2 opacity-50" />
            <span className="text-sm font-medium">Drop files here</span>
          </div>
        </div>
      </div>
    </div>
  );
}
