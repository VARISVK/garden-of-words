import React, { useState } from 'react';
import { Phone, Lock, ArrowRight } from 'lucide-react';
import AuthLayout from './AuthLayout';

const SignIn = ({ onSwitch, onSubmit }) => {
  const [formData, setFormData] = useState({
    mobile: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="tel"
              name="mobile"
              placeholder="+1 234 567 890"
              required
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500 transition-colors"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Password
            </label>
            <button
              type="button"
              className="text-xs text-green-500 font-bold hover:underline bg-transparent border-none"
            >
              Forgot?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              required
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500 transition-colors"
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary bg-green-500 hover:bg-green-600 text-white mt-4"
        >
          Sign In
          <ArrowRight size={20} />
        </button>

        <p className="text-center text-slate-400 text-sm mt-8">
          New to Garden of words?{' '}
          <button
            type="button"
            onClick={onSwitch}
            className="text-green-500 font-bold hover:underline bg-transparent border-none"
          >
            Create Account
          </button>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
