
import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import { Calculator, Mail, Lock, Loader2, AlertCircle, WifiOff, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthProps {
  onEnterOfflineMode?: () => void;
}
GOTRUE_SECURITY_MANUAL_LINKING_ENABLED: true

export const Auth: React.FC<AuthProps> = ({ onEnterOfflineMode }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);
  response = supabase.auth.link_identity({'provider': 'lark'})

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || '认证失败，请检查账号信息' });
    } finally {
      setLoading(false);
    }
  };
  
  const handleLarkLogin = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'feishu',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || '飞书登录失败' });
      setLoading(false);
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-8 h-8 text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">未连接数据库</h2>
          <p className="text-slate-500 mb-8">
            检测到环境变量未配置。应用将以离线演示模式运行，数据无法保存。
          </p>
          
          <button
            onClick={onEnterOfflineMode}
            className="w-full bg-slate-900 text-white p-3 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 flex items-center justify-center gap-2 group"
          >
            进入演示模式
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="flex flex-col items-center justify-center gap-3 mb-8">
          <div className="bg-teal-600 p-2.5 rounded-xl">
            <Calculator className="w-7 h-7 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800 uppercase tracking-tight">AI项目ROI 评估助手</h1>
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mt-1">系统与数据</p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg mb-6 flex items-center gap-2 text-amber-800 text-xs">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>仅限授权访问。</span>
        </div>

        {message && (
          <div className={`p-4 rounded-lg mb-6 flex items-start gap-3 text-sm ${
            message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
          }`}>
            <AlertCircle className="w-5 h-5 shrink-0" />
            {message.text}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">邮箱</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="email"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">密码</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="password"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

        
          <div className="mt-6">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400">或者使用</span>
              </div>
            </div>
          
            <button
              onClick={handleLarkLogin}
              disabled={loading}
              className="w-full bg-white border border-slate-200 text-slate-700 p-3 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="#3370FF"/>
                <path d="M11 7H13V11H17V13H13V17H11V13H7V11H11V7Z" fill="#3370FF"/>
              </svg>
              飞书快捷登录
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 text-white p-3 rounded-xl font-semibold hover:bg-teal-700 transition-all shadow-lg shadow-teal-100 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                正在登录...
              </>
            ) : (
              '登录'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
            如果您无法访问，请联系SSC系统与数据团队。
          </p>
        </div>
      </div>
    </div>
  );
};
