import { useState } from 'react';
import { ArrowLeft, KeyRound } from 'lucide-react';

interface AdminAuthViewProps {
  envPasscodeActive: boolean;
  onAuthenticated: (token: string, admin: { id: string; name: string; email: string }) => void;
  onBackToSite: () => void;
}

export function AdminAuthView({
  envPasscodeActive: _envPasscodeActive,
  onAuthenticated,
  onBackToSite,
}: AdminAuthViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both your administrator email and password.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid email or password.');
      } else {
        onAuthenticated(data.token, data.admin);
      }
    } catch {
      setError('Network error while connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EAD6] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-[#DFC9A6] bg-[#FCF7EE] shadow-xl overflow-hidden">
        <div className="bg-[#79131E] px-7 py-6 text-[#FCF7EE]">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFBE73] mb-1">
            Manish Astrology CMS
          </p>
          <h1 className="font-display text-3xl font-medium">Admin Portal Sign In</h1>
          <p className="text-xs text-[#FCF7EE]/80 mt-1">
            Sign in with your administrator email and password to manage website content, images, and inquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-7 space-y-4">
          <div>
            <label htmlFor="adm-email" className="block text-xs font-semibold text-[#2A1400] mb-1">
              Administrator Email
            </label>
            <input
              id="adm-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@manishjiastrologer.com"
              className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="adm-pass" className="block text-xs font-semibold text-[#2A1400] mb-1">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-[#79131E]/10 border border-[#79131E]/30 px-3.5 py-2.5 text-xs font-medium text-[#79131E]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#79131E] hover:bg-[#5E0D16] py-3 text-sm font-semibold text-[#FCF7EE] transition-colors disabled:opacity-60"
          >
            <KeyRound className="w-4 h-4" />
            <span>{loading ? 'Signing in...' : 'Sign In to Admin Portal'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToSite}
            className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#6D5540] hover:text-[#79131E] pt-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </button>
        </form>
      </div>
    </div>
  );
}
