import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '', role: 'patient' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, formData);
      login(res.data);
      toast.success('Welcome back! Login successful.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { credential } = credentialResponse;
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/google-login`, { idToken: credential });
      login(res.data);
      toast.success('Google Login successful!');
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Google Login failed');
    }
  };

  const handleGoogleError = () => {
    toast.error('Google Login failed');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-hidden pt-28 pb-16">
      {/* Background glow effects */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-4xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left column: Branding & Highlights (hidden on small screens) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between space-y-8 text-white pr-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span>🩺</span>
              <span>Patient & Doctor Portal</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight mb-4">
              Welcome back to <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">SmartHealth.</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed">
              Access your medical consultations, health records, e-prescriptions, and appointments.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
            <div className="flex items-center space-x-3 text-cyan-400 font-bold text-sm">
              <span>⚡</span>
              <span>Instant AI Symptom Analysis</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Check symptoms and get personalized doctor recommendations in seconds.
            </p>
          </div>

          <div className="pt-2 text-xs text-slate-500 flex items-center space-x-2">
            <span>🔒</span>
            <span>End-to-End Encrypted Healthcare Portal</span>
          </div>
        </div>

        {/* Right column: Login Card */}
        <div className="w-full lg:col-span-7">
          <div className="glass-premium rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/15 bg-slate-900/80 backdrop-blur-xl p-8 sm:p-10">
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 mx-auto mb-4">
                <span className="text-white text-3xl">🩺</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white">Sign In</h2>
              <p className="text-slate-400 mt-2 text-sm font-medium">Access your health records and consultations</p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col items-center gap-3">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  theme="filled_blue"
                  size="large"
                  shape="pill"
                  width="100%"
                />
                <div className="relative w-full py-2">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-800"></span>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="px-4 bg-slate-900 text-slate-500 font-bold tracking-wider">
                      Or sign in with email
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                    Login As
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={onChange}
                    className="w-full px-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-semibold cursor-pointer"
                  >
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">✉️</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={onChange}
                      required
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔒</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={onChange}
                      required
                      className="w-full pl-11 pr-10 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-premium py-4 text-base font-bold shadow-xl shadow-indigo-600/30 mt-6 flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Bottom Links */}
            <div className="mt-8 pt-6 border-t border-slate-800 text-center space-y-3">
              <p className="text-slate-400 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-indigo-400 font-bold hover:underline">
                  Create Account
                </Link>
              </p>
              
              <div className="flex justify-center items-center space-x-4 text-xs text-slate-500">
                <Link to="/admin" className="hover:text-slate-300 transition-colors">
                  Admin Login
                </Link>
                <span>•</span>
                <Link to="/" className="hover:text-slate-300 transition-colors">
                  Back to Home
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
