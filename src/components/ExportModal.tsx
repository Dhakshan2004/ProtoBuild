import { useEffect, useState } from 'react';
import { X, Copy, Download, Check } from 'lucide-react';

interface ExportModalProps {
  open: boolean;
  html: string;
  fileName: string;
  onClose: () => void;
  onCopied: () => void;
}

export function ExportModal({ open, html, fileName, onClose, onCopied }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      onCopied();
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = html;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopied();
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/35 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Standalone Portfolio HTML"
        className="w-full max-w-2xl red-gradient-panel backdrop-blur-md rounded-xl border border-ui-border shadow-2xl p-6 flex flex-col gap-4 text-ui-text"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Standalone Portfolio HTML</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-1.5 rounded-full hover:bg-ui-elevated text-ui-muted hover:text-ui-text cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-ui-muted leading-relaxed">
          Copy the self-contained HTML below (styled with Tailwind CDN and your selected Google Font), or download it directly as an HTML file.
        </p>

        <textarea
          readOnly
          rows={11}
          value={html}
          aria-label="Exported HTML source"
          className="w-full rounded-md border border-ui-border bg-ui-bg p-3 font-mono text-xs text-ui-text resize-none focus:outline-none focus:ring-2 focus:ring-ui-accent/40"
        />

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ui-elevated border border-ui-border text-ui-text text-xs font-medium hover:bg-ui-hover transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download .html</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied!' : 'Copy HTML'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
