import { useEffect, useState } from 'react';
import { Check, Copy, RefreshCw, ShieldCheck, X } from 'lucide-react';

interface RemoteSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestCallback: (code: string) => void;
}

function createSessionCode(): string {
  const partA = Math.floor(100 + Math.random() * 900);
  const partB = Math.floor(100 + Math.random() * 900);
  return `${partA}-${partB}`;
}

export function RemoteSessionModal({
  isOpen,
  onClose,
  onRequestCallback,
}: RemoteSessionModalProps) {
  const [code, setCode] = useState<string>(createSessionCode);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCode(createSessionCode());
      setCopied(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="remote-session-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close remote support modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-medium text-sky-700 mb-2">
          <ShieldCheck className="h-4 w-4" />
          <span>256-bit TLS Encrypted · One-Time Session</span>
        </div>

        <h3
          id="remote-session-title"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Start Remote Support Session
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Provide this temporary session code to your IT by Z Solutions LLC technician when calling or submitting a callback request.
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4">
          <span className="font-mono text-3xl font-semibold tracking-widest text-slate-900 tabular-nums">
            {code}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setCode(createSessionCode());
                setCopied(false);
              }}
              aria-label="Generate new session code"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        <ol className="mt-5 space-y-2.5 text-sm text-slate-600 list-decimal pl-5">
          <li>
            Call{' '}
            <a
              href="tel:+15419994927"
              className="font-semibold text-slate-900 tabular-nums hover:text-sky-700"
            >
              541-999-4927
            </a>{' '}
            or request a callback below with your 6-digit code.
          </li>
          <li>
            Launch the single-use remote client when prompted by your assigned technician.
          </li>
          <li>
            Watch every step live—you retain full cursor control and can terminate access at any time.
          </li>
        </ol>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onRequestCallback(code)}
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap"
          >
            Request Callback With Code
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
