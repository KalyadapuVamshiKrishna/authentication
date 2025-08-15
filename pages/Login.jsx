import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../contexts/AuthProvider';

const schema = z.object({
  emailOrUsername: z.string().min(3),
  password: z.string().min(8),
});

export default function Login() {
  const { register: registerInput, handleSubmit } = useForm({ resolver: zodResolver(schema) });
  const { login } = useAuth();

  const onSubmit = async (values) => {
    try {
      await login(values);
      window.location.href = '/';
    } catch (e) {
      alert(e.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...registerInput('emailOrUsername')} placeholder="Email or username" className="w-full p-3 border rounded" />
        <input {...registerInput('password')} type="password" placeholder="Password" className="w-full p-3 border rounded" />
        <button className="w-full p-3 bg-green-600 text-white rounded" type="submit">Login</button>
      </form>
    </div>
  );
}