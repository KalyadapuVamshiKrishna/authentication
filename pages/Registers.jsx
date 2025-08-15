import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../contexts/AuthProvider';

const schema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(20),
  password: z.string().min(8),
});

export default function Register() {
  const { register: registerInput, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
  const { register: doRegister } = useAuth();

  const onSubmit = async (values) => {
    try {
      await doRegister(values);
      // redirect to feed or home
      window.location.href = '/';
    } catch (e) {
      alert(e.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Create account</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...registerInput('email')} placeholder="Email" className="w-full p-3 border rounded" />
        <input {...registerInput('username')} placeholder="Username" className="w-full p-3 border rounded" />
        <input {...registerInput('password')} type="password" placeholder="Password" className="w-full p-3 border rounded" />
        <button className="w-full p-3 bg-blue-600 text-white rounded" type="submit">Register</button>
      </form>
    </div>
  );
}