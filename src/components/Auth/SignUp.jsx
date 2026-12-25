import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, User, Lock, ArrowRight } from 'lucide-react';
import AuthLayout from './AuthLayout';

const SignUp = ({ onSwitch, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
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
    <AuthLayout title="Create Account" subtitle="Join the Garden of words community">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              required
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500 transition-colors"
              onChange={handleChange}
            />
          </div>
        </div>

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
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">
            Password
          </label>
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
          Create Account
          <ArrowRight size={20} />
        </button>

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitch}
            className="text-green-500 font-bold hover:underline bg-transparent border-none"
          >
            Sign In
          </button>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
