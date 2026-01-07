
import React, { useState } from 'react';
import { supabase } from './services/supabaseClient';
import { Lock, Mail, User, ArrowRight, Loader2, Sparkles, AlertCircle } from 'lucide-react';

export default function Auth() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;
                alert('Cadastro realizado! Verifique seu e-mail para confirmar (se necessário) ou faça login.');
                setIsLogin(true);
            }
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro inesperado');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8fafc] overflow-hidden relative">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-400/20 rounded-full blur-[100px] animate-pulse delay-700" />

            <div className="w-full max-w-md relative z-10 animate-fade-in-up">
                {/* Card */}
                <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-200/50 border border-white/50 bg-white/60 backdrop-blur-xl">

                    <div className="text-center space-y-4 mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-300 text-white mb-2 rotate-3 hover:rotate-0 transition-transform duration-300">
                            <Lock size={28} />
                        </div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                            {isLogin ? 'Bem-vindo de volta' : 'Criar nova conta'}
                        </h1>
                        <p className="text-slate-500 font-medium">
                            {isLogin
                                ? 'Acesse sua área de inteligência de mercado'
                                : 'Junte-se a nós e potencialize suas vendas'}
                        </p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div className="space-y-4">
                            <div className="group relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    placeholder="seu@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-semibold text-slate-700"
                                />
                            </div>

                            <div className="group relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                    <User size={20} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    placeholder="Sua senha secreta"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-semibold text-slate-700"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex items-start gap-3 animate-fade-in-up">
                                <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                                <p className="text-sm text-red-600 font-bold">{error}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Processando...
                                </>
                            ) : (
                                <>
                                    {isLogin ? 'Entrar no Sistema' : 'Cadastrar Grátis'}
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                        <button
                            onClick={() => { setIsLogin(!isLogin); setError(null); }}
                            className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 mx-auto group"
                        >
                            {isLogin ? (
                                <>
                                    Não tem uma conta? <span className="text-indigo-600 underline decoration-2 underline-offset-2 group-hover:decoration-indigo-400">Cadastre-se</span>
                                </>
                            ) : (
                                <>
                                    Já possui conta? <span className="text-indigo-600 underline decoration-2 underline-offset-2 group-hover:decoration-indigo-400">Faça Login</span>
                                </>
                            )}
                        </button>
                    </div>

                </div>

                <p className="mt-8 text-center text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2 opacity-60">
                    <Sparkles size={12} />
                    Protected by Supabase Auth
                </p>
            </div>
        </div>
    );
}
