import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { authService, type SignupPayload } from '../services/auth';
import { Loader2, Mail, Lock, Hash, User, Building, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState<SignupPayload>({
    tenant_name: '',
    tenant_slug: '',
    full_name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const signupMutation = useMutation({
    mutationFn: async (data: SignupPayload) => {
      return await authService.signup(data);
    },
    onSuccess: async (data) => {
      const token = data.access_token || data.token;
      if (token) {
        useAuthStore.getState().setAuth({} as any, token);
        try {
          const userRes = await authService.getMe();
          setAuth(userRes, token);
          navigate('/dashboard');
        } catch (err) {
          navigate('/login');
        }
      } else {
        navigate('/login');
      }
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to create account');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    signupMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex bg-white font-sans text-gray-900">
      {/* Brand Section - Visible only on Desktop */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-purple-700">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 -left-1/4 w-full h-full bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute bottom-0 -right-1/4 w-full h-full bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-700"></div>
          <div className="absolute top-1/4 right-0 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        </div>

        <div className="relative z-10 w-full flex flex-col justify-between p-16 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Botmind AI</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl font-extrabold leading-tight">
              Start your journey with <span className="text-purple-300">Infinite</span> possibilities.
            </h1>
            <p className="text-lg text-purple-100 max-w-lg leading-relaxed">
              Create your workspace in seconds and unlock the full power of AI-driven business intelligence.
            </p>

            <div className="space-y-4 pt-8">
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <div className="w-10 h-10 rounded-full bg-purple-500/30 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Free 14-day trial</h3>
                  <p className="text-xs text-purple-200">No credit card required to get started.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <div className="w-10 h-10 rounded-full bg-purple-500/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Full API Access</h3>
                  <p className="text-xs text-purple-200">Deploy widgets and webhooks instantly.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-sm text-purple-300">
            © 2026 Botmind AI. All rights reserved.
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50/50">
        <div className="max-w-md w-full space-y-8 rounded-3xl border border-white/70 bg-white/80 p-7 shadow-xl shadow-zinc-200/60 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Join Botmind AI and start scaling your operations.
            </p>
          </div>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-3 animate-in shake duration-500">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="tenant_name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Building className="w-4 h-4 text-purple-500" />
                  Company Name
                </label>
                <input
                  id="tenant_name"
                  name="tenant_name"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900"
                  placeholder="Acme Corp"
                  value={formData.tenant_name}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tenant_slug" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Hash className="w-4 h-4 text-purple-500" />
                  Workspace Slug
                </label>
                <input
                  id="tenant_slug"
                  name="tenant_slug"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900"
                  placeholder="acme-corp"
                  value={formData.tenant_slug}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="full_name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-purple-500" />
                Full Name
              </label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900"
                placeholder="John Doe"
                value={formData.full_name}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-500" />
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-500" />
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={signupMutation.isPending}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 focus:ring-4 focus:ring-purple-100 transition-all shadow-lg shadow-purple-200 disabled:opacity-70 group hover-lift"
            >
              {signupMutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-purple-600 hover:text-purple-700 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// Helper icon
function AlertCircle({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
