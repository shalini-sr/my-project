import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

const Login = () => {
    const [isAdmin, setIsAdmin] = useState(false);

    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex items-center justify-center overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-white rounded-[2.5rem] shadow-2xl border border-primary/5 overflow-hidden">
                    {/* Role Toggle */}
                    <div className="flex p-2 bg-secondary/10 mx-8 mt-10 rounded-2xl relative">
                        <motion.div
                            animate={{ x: isAdmin ? '100%' : '0%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="absolute inset-y-2 left-2 w-[calc(50%-8px)] bg-primary rounded-xl shadow-lg"
                        />
                        <button
                            onClick={() => setIsAdmin(false)}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-widest relative z-10 transition-colors ${!isAdmin ? 'text-white' : 'text-primary/40'}`}
                        >
                            <User className="w-4 h-4" /> User
                        </button>
                        <button
                            onClick={() => setIsAdmin(true)}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-widest relative z-10 transition-colors ${isAdmin ? 'text-white' : 'text-primary/40'}`}
                        >
                            <ShieldCheck className="w-4 h-4" /> Admin
                        </button>
                    </div>

                    <div className="p-10">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-serif text-primary mb-2">
                                {isAdmin ? 'Internal Access' : 'Welcome Back'}
                            </h1>
                            <p className="text-sm text-text/60 font-light italic">
                                {isAdmin ? 'Administrative control panel login' : 'Access your manufacturing dashboard'}
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 ml-1">
                                    {isAdmin ? 'Employee ID' : 'Email Address'}
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-5 flex items-center text-primary/40 group-focus-within:text-accent transition-colors">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder={isAdmin ? "EP-XXXX" : "name@company.com"}
                                        className="w-full bg-secondary/10 border-none rounded-2xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-accent/50 outline-none transition-all font-light"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 ml-1">
                                    Security Key
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-5 flex items-center text-primary/40 group-focus-within:text-accent transition-colors">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full bg-secondary/10 border-none rounded-2xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-accent/50 outline-none transition-all font-light"
                                    />
                                </div>
                            </div>

                            {!isAdmin && (
                                <div className="flex justify-end">
                                    <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-accent hover:opacity-80 transition-opacity">
                                        Forgot Password?
                                    </button>
                                </div>
                            )}

                            <Button className="w-full rounded-2xl py-6 bg-primary text-white hover:bg-primary/95 shadow-xl transition-all font-medium text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                                {isAdmin ? 'Authenticate' : 'Sign In'} <ArrowRight className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>

                    <div className="bg-primary/5 p-8 text-center border-t border-primary/5">
                        <p className="text-xs text-text/60 font-light">
                            {isAdmin ? 'Unauthorized access is strictly monitored' : "Don't have an account? "}
                            {!isAdmin && (
                                <button className="text-accent font-bold uppercase tracking-widest ml-1 hover:underline">
                                    Register
                                </button>
                            )}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
