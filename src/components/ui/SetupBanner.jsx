import { AlertTriangle, ExternalLink } from 'lucide-react';

export default function SetupBanner() {
  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-2xl p-6 mb-6">
      <div className="flex gap-3">
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={20} />
        <div>
          <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-1">Connect Your Google Sheet</h3>
          <p className="text-sm text-amber-700 dark:text-amber-400 mb-3">
            Open <code className="bg-amber-100 dark:bg-amber-800/50 px-1 rounded font-mono text-xs">src/config.js</code> and paste your Google Sheet ID into the <code className="bg-amber-100 dark:bg-amber-800/50 px-1 rounded font-mono text-xs">SHEET_ID</code> field.
          </p>
          <ol className="text-sm text-amber-700 dark:text-amber-400 space-y-1 list-decimal list-inside">
            <li>Open your Google Sheet</li>
            <li>Click <strong>Share</strong> → <em>Anyone with the link → Viewer</em></li>
            <li>Copy the Sheet ID from the URL (the long string between <code className="font-mono text-xs">/d/</code> and <code className="font-mono text-xs">/edit</code>)</li>
            <li>Paste it into <code className="font-mono text-xs">src/config.js</code></li>
          </ol>
          <a
            href="https://docs.google.com/spreadsheets"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-amber-600 hover:text-amber-800 mt-3"
          >
            Open Google Sheets <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
