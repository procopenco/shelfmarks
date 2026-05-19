import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@shelfmarks/shared';
import type { CloudProvider } from '@shelfmarks/shared';

export function AuthScreen() {
  const { login } = useAuth();
  const [loading, setLoading] = useState<CloudProvider | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(provider: CloudProvider) {
    setLoading(provider);
    setError(null);
    try {
      await login(provider);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(null);
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          backgroundColor: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          borderRadius: 16,
          padding: '48px 40px',
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 24px 64px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.6)',
          textAlign: 'center',
        }}
      >
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 800, color: '#111827', letterSpacing: -0.5 }}>
            Shelfmarks
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: '#6b7280' }}>
            Your bookmarks, your cloud. Connect to get started.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ProviderButton
            provider="google"
            label="Continue with Google Drive"
            icon={<GoogleIcon />}
            loading={loading === 'google'}
            onClick={() => handleLogin('google')}
          />
          <ProviderButton
            provider="onedrive"
            label="Continue with OneDrive"
            icon={<OneDriveIcon />}
            loading={loading === 'onedrive'}
            onClick={() => handleLogin('onedrive')}
          />
        </div>

        {error && (
          <p style={{ marginTop: 16, fontSize: 13, color: '#ef4444' }}>{error}</p>
        )}

        <p style={{ marginTop: 24, fontSize: 12, color: '#9ca3af' }}>
          Your bookmarks are stored in your own cloud storage.
          <br />
          Shelfmarks never sees your data.
        </p>
      </motion.div>
    </div>
  );
}

interface ProviderButtonProps {
  provider: CloudProvider;
  label: string;
  icon: React.ReactNode;
  loading: boolean;
  onClick: () => void;
}

function ProviderButton({ label, icon, loading, onClick }: ProviderButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 20px',
        borderRadius: 8,
        border: '1px solid #e5e7eb',
        backgroundColor: loading ? '#f9fafb' : '#fff',
        cursor: loading ? 'not-allowed' : 'pointer',
        fontSize: 14,
        fontWeight: 600,
        color: '#374151',
        width: '100%',
        transition: 'all 0.15s ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}
      onMouseEnter={(e) => {
        if (!loading) {
          (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
          (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
        (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
      }}
    >
      {loading ? (
        <span style={{ width: 20, height: 20, borderRadius: '50%', border: '2px solid #e5e7eb', borderTopColor: '#2563eb', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
      ) : (
        icon
      )}
      {loading ? 'Connecting…' : label}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function OneDriveIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 21 14" style={{ flexShrink: 0 }}>
      <path d="M12.511 3.27C11.54 1.327 9.538 0 7.224 0A6.224 6.224 0 001 6.224c0 .43.045.849.13 1.253A4.337 4.337 0 005.428 14H16.64a4.36 4.36 0 004.36-4.36 4.36 4.36 0 00-4.955-4.315 6.248 6.248 0 00-3.534-2.055z" fill="#0364B8" />
    </svg>
  );
}
