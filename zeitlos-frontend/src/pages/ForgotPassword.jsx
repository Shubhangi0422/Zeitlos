import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { Mail, Lock, ArrowRight, Sparkles, ArrowLeft, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { forgotPassword, verifyResetOtp, resetPassword } from '../services/authService';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Step state: 1 (Email), 2 (OTP), 3 (New Password)
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Timer for Resend Cooldown
  const [resendCooldown, setResendCooldown] = useState(0);

  // Pre-fill email if passed in state from Login page
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  // Resend cooldown timer decrement loop
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Password Validation Checks
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return;

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await forgotPassword(email);
      toast.success(res.message || 'OTP verification code sent to your email.');
      setStep(2);
      setResendCooldown(60); // Start 60s cooldown
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send OTP. Please check your email.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyResetOtp(email, otp);
      toast.success(res.message || 'OTP verified successfully.');
      setStep(3);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) return;

    if (!isPasswordValid) {
      toast.error('Password does not meet the requirements.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await resetPassword(email, otp, password);
      toast.success(res.message || 'Password updated successfully.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      toast.success(res.message || 'A new verification code has been sent.');
      setResendCooldown(60);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  // Step transition variants
  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3, ease: 'easeIn' } }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7F4] text-[#111111] font-sans flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating back button to login */}
      <Link
        to="/login"
        className="absolute top-6 left-6 z-30 flex items-center space-x-2 bg-white/80 hover:bg-white text-[#111111] px-4 py-2 border border-[#111111]/5 text-[9px] tracking-widest font-black uppercase transition-all shadow-xs"
      >
        <ArrowLeft size={12} />
        <span>BACK TO LOGIN</span>
      </Link>

      <div className="w-full max-w-md z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/85 backdrop-blur-md border border-[#111111]/5 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] relative overflow-hidden"
        >
          {/* Gold Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF37]" />

          {/* Stepper indicators */}
          <div className="flex justify-center items-center space-x-3 mb-8">
            <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-[#111111]' : 'w-2 bg-[#111111]/10'}`} />
            <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-[#111111]' : 'w-2 bg-[#111111]/10'}`} />
            <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 3 ? 'w-8 bg-[#111111]' : 'w-2 bg-[#111111]/10'}`} />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 px-3 py-1 text-[8.5px] tracking-[0.25em] text-[#D4AF37] uppercase font-black mb-4">
                    <Sparkles size={10} />
                    <span>MEMBER PASSWORD RECOVERY</span>
                  </div>
                  <h3 className="font-serif font-black text-3xl text-[#111111] tracking-wide uppercase leading-none mb-3">
                    Forgot Password?
                  </h3>
                  <p className="text-[10px] tracking-widest text-[#7A7A7A] uppercase font-bold max-w-xs mx-auto leading-relaxed">
                    Enter your email and we'll send you a verification code.
                  </p>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-5">
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full bg-[#F8F7F4]/60 border border-[#111111]/10 focus:border-[#D4AF37] text-[#111111] text-xs pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-[#7A7A7A]/50"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !email}
                    className="w-full py-4 bg-[#111111] text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-[#111111] transition-all duration-300 rounded-none shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:hover:bg-[#111111] disabled:hover:text-white"
                  >
                    <span>{loading ? 'SENDING CODE...' : 'SEND OTP'}</span>
                    {!loading && <ArrowRight size={14} />}
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 px-3 py-1 text-[8.5px] tracking-[0.25em] text-[#D4AF37] uppercase font-black mb-4">
                    <ShieldCheck size={10} />
                    <span>SECURITY VERIFICATION</span>
                  </div>
                  <h3 className="font-serif font-black text-3xl text-[#111111] tracking-wide uppercase leading-none mb-3">
                    Verify OTP
                  </h3>
                  <p className="text-[10px] tracking-widest text-[#7A7A7A] uppercase font-bold max-w-xs mx-auto leading-relaxed">
                    We've sent a 6-digit verification code to <span className="text-[#111111] break-all font-black">{email}</span>.
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-5">
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Verification Code
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="123456"
                        className="w-full bg-[#F8F7F4]/60 border border-[#111111]/10 focus:border-[#D4AF37] text-center text-lg tracking-[0.5em] pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-bold placeholder:tracking-normal placeholder:text-xs placeholder:text-[#7A7A7A]/50"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otp.length !== 6}
                    className="w-full py-4 bg-[#111111] text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-[#111111] transition-all duration-300 rounded-none shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:hover:bg-[#111111] disabled:hover:text-white"
                  >
                    <span>{loading ? 'VERIFYING...' : 'VERIFY CODE'}</span>
                    {!loading && <ArrowRight size={14} />}
                  </button>
                </form>

                <div className="text-center pt-2">
                  {resendCooldown > 0 ? (
                    <span className="text-[10px] tracking-widest text-[#7A7A7A] uppercase font-bold">
                      Resend OTP in {resendCooldown}s
                    </span>
                  ) : (
                    <button
                      onClick={handleResendOtp}
                      disabled={loading}
                      className="text-[10px] tracking-widest text-[#111111] hover:text-[#D4AF37] uppercase font-black transition-colors underline"
                    >
                      Resend OTP Code
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 px-3 py-1 text-[8.5px] tracking-[0.25em] text-[#D4AF37] uppercase font-black mb-4">
                    <Lock size={10} />
                    <span>CREDENTIAL RESET</span>
                  </div>
                  <h3 className="font-serif font-black text-3xl text-[#111111] tracking-wide uppercase leading-none mb-3">
                    Create New Password
                  </h3>
                  <p className="text-[10px] tracking-widest text-[#7A7A7A] uppercase font-bold max-w-xs mx-auto leading-relaxed">
                    Set a strong password to protect your drops account.
                  </p>
                </div>

                <form onSubmit={handleResetPassword} className="space-y-5">
                  {/* New Password */}
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#F8F7F4]/60 border border-[#111111]/10 focus:border-[#D4AF37] text-xs pl-11 pr-12 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-[#7A7A7A]/50"
                        required
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7A7A] hover:text-[#111111] transition-colors"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#F8F7F4]/60 border border-[#111111]/10 focus:border-[#D4AF37] text-xs pl-11 pr-12 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-[#7A7A7A]/50"
                        required
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7A7A] hover:text-[#111111] transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Password Strength Checklist */}
                  <div className="bg-[#F8F7F4] border border-[#111111]/5 p-4 space-y-2 text-[10px] tracking-wide uppercase font-bold text-[#7A7A7A]">
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${hasMinLength ? 'bg-green-500' : 'bg-[#111111]/15'}`} />
                      <span>At least 8 characters</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${hasUppercase ? 'bg-green-500' : 'bg-[#111111]/15'}`} />
                      <span>One uppercase letter (A-Z)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${hasLowercase ? 'bg-green-500' : 'bg-[#111111]/15'}`} />
                      <span>One lowercase letter (a-z)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${hasNumber ? 'bg-green-500' : 'bg-[#111111]/15'}`} />
                      <span>One number (0-9)</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !isPasswordValid || password !== confirmPassword}
                    className="w-full py-4 bg-[#111111] text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-[#111111] transition-all duration-300 rounded-none shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:hover:bg-[#111111] disabled:hover:text-white"
                  >
                    <span>{loading ? 'RESETTING...' : 'UPDATE PASSWORD'}</span>
                    {!loading && <ArrowRight size={14} />}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;
