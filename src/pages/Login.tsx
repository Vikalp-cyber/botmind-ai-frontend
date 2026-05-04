import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { authService, type LoginPayload } from '../services/auth';
import { Loader2, Mail, Lock, Hash, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState<LoginPayload>({
    tenant_slug: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const loginMutation = useMutation({
    mutationFn: async (data: LoginPayload) => {
      const loginRes = await authService.login(data);
      return loginRes;
    },
    onSuccess: async (data) => {
      const token = data.access_token || data.token;
      useAuthStore.getState().setAuth({} as any, token);

      try {
        const userRes = await authService.getMe();
        setAuth(userRes, token);
        navigate('/dashboard');
      } catch (err) {
        setError('Failed to fetch user profile');
        useAuthStore.getState().logout();
      }
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Invalid credentials');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    loginMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex bg-white font-sans text-gray-900">
      {/* Brand Section - Visible only on Desktop */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-purple-700">
        {/* Abstract Mesh Gradient Background */}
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
              Empower your business with <span className="text-purple-300">Intelligent</span> automation.
            </h1>
            <p className="text-lg text-purple-100 max-w-lg leading-relaxed">
              Join thousands of teams scaling their operations with our state-of-the-art AI dashboard and ingestion engine.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <ShieldCheck className="w-6 h-6 mb-3 text-purple-300" />
                <h3 className="font-semibold mb-1">Enterprise Secure</h3>
                <p className="text-xs text-purple-200">Bank-grade encryption for all your knowledge data.</p>
              </div>
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <Sparkles className="w-6 h-6 mb-3 text-purple-300" />
                <h3 className="font-semibold mb-1">AI Driven</h3>
                <p className="text-xs text-purple-200">Leverage RAG and LLMs to automate your workflows.</p>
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
              Sign in to platform
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Welcome back! Enter your details to continue.
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-3 animate-in shake duration-500">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-5">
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
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900 placeholder:text-gray-400"
                  placeholder="acme-corp"
                  value={formData.tenant_slug}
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
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900 placeholder:text-gray-400"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-500" />
                    Password
                  </label>
                  <Link to="#" className="text-xs font-semibold text-purple-600 hover:text-purple-700">
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all text-gray-900 placeholder:text-gray-400"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 focus:ring-4 focus:ring-purple-100 transition-all shadow-lg shadow-purple-200 disabled:opacity-70 group hover-lift"
            >
              {loginMutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-purple-600 hover:text-purple-700 transition-colors">
              Create an account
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
