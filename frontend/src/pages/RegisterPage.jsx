import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { openLoginModal } = useModal();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    password: '',
    confirmPassword: ''
  });
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { credential } = credentialResponse;
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/google-login`, { idToken: credential });
      login(res.data);
      toast.success('Registration & Login successful!');
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Google registration failed');
    }
  };

  const handleGoogleError = () => {
    toast.error('Google registration failed. Please try with email.');
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/register/patient-send-otp`, {
        name: formData.name,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        password: formData.password
      });
      toast.success('OTP sent to your email!');
      setStep(2);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send OTP.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/register/patient-verify-otp`, {
        email: formData.email,
        otp
      });
      toast.success('Account created successfully! Logging you in...');
      
      // Auto-login after successful registration
      try {
        const loginRes = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
          email: formData.email,
          password: formData.password,
          role: 'patient'
        });
        login(loginRes.data);
        navigate('/dashboard');
      } catch (loginErr) {
        toast.success('Please log in with your new credentials.');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'OTP verification failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-hidden pt-28 pb-16">
      {/* Background glow effects */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-5xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left column: Branding & Highlights (hidden on small screens) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between space-y-8 text-white pr-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span>✨</span>
              <span>Next-Gen Healthcare</span>
            </div>
            <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Join the future of <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">Digital Health.</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed">
              Create your SmartHealth account today to consult certified doctors, manage medical records, and order medications with ease.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-xl shrink-0">
                🩺
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-200">500+ Top Specialists</h4>
                <p className="text-xs text-slate-400 mt-0.5">Instant online consultations and clinic appointments.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-xl shrink-0">
                🔒
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-200">HIPAA Compliant & Secure</h4>
                <p className="text-xs text-slate-400 mt-0.5">256-bit encrypted health records & verified OTP flow.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-xl shrink-0">
                💊
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-200">Instant Pharmacy Delivery</h4>
                <p className="text-xs text-slate-400 mt-0.5">Genuine prescription medicines delivered to your doorstep.</p>
              </div>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-500 flex items-center space-x-2">
            <span>🛡️</span>
            <span>Over 10,000+ active patients trust SmartHealth</span>
          </div>
        </div>

        {/* Right column: Registration Card */}
        <div className="w-full lg:col-span-7">
          <div className="glass-premium rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/15 bg-slate-900/80 backdrop-blur-xl p-8 sm:p-10">
            
            {step === 1 ? (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 mx-auto mb-4">
                    <span className="text-white text-3xl">🌿</span>
                  </div>
                  <h2 className="text-3xl font-extrabold text-white">Create Account</h2>
                  <p className="text-slate-400 mt-2 text-sm font-medium">Sign up for a free SmartHealth patient account</p>
                </div>

                {/* Google One-Click Registration */}
                <div className="space-y-6">
                  <div className="flex flex-col items-center gap-3">
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={handleGoogleError}
                      theme="filled_blue"
                      size="large"
                      shape="pill"
                      text="signup_with"
                      width="100%"
                    />
                    <div className="relative w-full py-2">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-800"></span>
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="px-4 bg-slate-900 text-slate-500 font-bold tracking-wider">
                          Or register with email
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">👤</span>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={onChange}
                            required
                            placeholder="John Doe"
                            className="w-full pl-11 pr-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">📱</span>
                          <input
                            type="tel"
                            name="mobileNumber"
                            value={formData.mobileNumber}
                            onChange={onChange}
                            required
                            placeholder="9876543210"
                            className="w-full pl-11 pr-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">✉️</span>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={onChange}
                          required
                          placeholder="john@example.com"
                          className="w-full pl-11 pr-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                          Password *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔒</span>
                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={onChange}
                            required
                            minLength={6}
                            placeholder="••••••••"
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

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider ml-1">
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔒</span>
                          <input
                            type={showPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={onChange}
                            required
                            placeholder="••••••••"
                            className="w-full pl-11 pr-4 py-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-premium py-4 text-base font-bold shadow-xl shadow-indigo-600/30 mt-6 flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending Verification Code...</span>
                        </>
                      ) : (
                        <>
                          <span>Continue with OTP Verification</span>
                          <span>→</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 mx-auto mb-4">
                    <span className="text-white text-3xl">📩</span>
                  </div>
                  <h2 className="text-3xl font-extrabold text-white">Verify Your Email</h2>
                  <p className="text-slate-400 mt-2 text-sm">
                    We've sent a 6-digit verification code to: <br />
                    <span className="text-cyan-400 font-bold">{formData.email}</span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-center text-slate-400 uppercase tracking-widest">
                      Enter 6-Digit OTP Code
                    </label>
                    <input
                      type="text"
                      maxLength="6"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      required
                      placeholder="000000"
                      className="w-full text-center text-3xl font-black tracking-[0.8rem] py-4 bg-slate-800/80 border border-slate-700/80 rounded-2xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || otp.length < 6}
                    className="w-full btn-premium py-4 text-base font-bold shadow-xl shadow-cyan-600/30 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Verifying & Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <span>Complete Registration</span>
                        <span>✓</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between text-xs font-semibold px-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      ← Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isSubmitting}
                      className="text-cyan-400 hover:underline"
                    >
                      Resend Code
                    </button>
                  </div>
                </form>
              </>
            )}

            {/* Bottom Links */}
            <div className="mt-8 pt-6 border-t border-slate-800 text-center space-y-3">
              <p className="text-slate-400 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-cyan-400 font-bold hover:underline">
                  Sign In here
                </Link>
              </p>
              
              <div className="flex justify-center items-center space-x-4 text-xs text-slate-500">
                <Link to="/register/admin" className="hover:text-slate-300 transition-colors">
                  Admin Setup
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

export default RegisterPage;
