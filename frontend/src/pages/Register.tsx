import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const register = useAuthStore((s) => s.register);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success('Account created!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 animate-fade-in">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-4xl text-cream text-center mb-2">Create Account</h1>
        <p className="text-cream/40 text-center mb-8">Join us and start shopping</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-cream/60 text-sm block mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-dark-gray border border-light-gray rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="text-cream/60 text-sm block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-dark-gray border border-light-gray rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-cream/60 text-sm block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-dark-gray border border-light-gray rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold text-charcoal py-3.5 rounded-full font-medium hover:bg-gold-light transition-colors disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? <span className="w-5 h-5 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <p className="text-cream/40 text-sm text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-gold hover:text-gold-light transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
