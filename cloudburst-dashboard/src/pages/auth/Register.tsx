import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { User, Mail, Lock, Phone, MapPin, Shield } from 'lucide-react';

export const Register: React.FC = () => {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const password = watch('password', '');

  const calculateStrength = (pass: string) => {
    let score = 0;
    if (!pass) return 0;
    if (pass.length > 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score; // 0 to 4
  };

  const strength = calculateStrength(password);
  const strengthColors = ['bg-slate-200', 'bg-danger', 'bg-warning', 'bg-primary', 'bg-safe'];
  const strengthLabels = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];

  const onSubmit = async (data: any) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      login({
        id: Math.random().toString(36).substr(2, 9),
        name: data.name,
        email: data.email,
        role: data.role,
        location: data.location,
        phone: data.phone
      });
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card variant="panel" className="w-full max-w-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Create Account</h2>
          <p className="text-slate-500 mt-2">Join the early warning network</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              icon={<User size={18} />}
              {...register('name', { required: 'Name is required' })}
              error={errors.name?.message as string}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={18} />}
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' }
              })}
              error={errors.email?.message as string}
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 234 567 8900"
              icon={<Phone size={18} />}
              {...register('phone', { required: 'Phone is required' })}
              error={errors.phone?.message as string}
            />

            <Input
              label="Location"
              type="text"
              placeholder="City, District"
              icon={<MapPin size={18} />}
              {...register('location', { required: 'Location is required' })}
              error={errors.location?.message as string}
            />

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Role
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3 text-slate-400">
                  <Shield size={18} />
                </div>
                <select
                  className="input-field pl-10 appearance-none bg-transparent"
                  {...register('role', { required: 'Role is required' })}
                >
                  <option value="Citizen" className="dark:bg-slate-800">Citizen</option>
                  <option value="Disaster Management Officer" className="dark:bg-slate-800">Disaster Management Officer</option>
                  <option value="Admin" className="dark:bg-slate-800">Admin</option>
                </select>
              </div>
              {errors.role && <p className="text-xs text-danger mt-1">{errors.role.message as string}</p>}
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={<Lock size={18} />}
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters' }
                })}
                error={errors.password?.message as string}
              />
              {password && (
                <div className="mt-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500">Password Strength</span>
                    <span className={`text-xs font-medium text-${strengthColors[strength].split('-')[1]}`}>
                      {strengthLabels[strength]}
                    </span>
                  </div>
                  <div className="flex gap-1 h-1.5 w-full">
                    {[1, 2, 3, 4].map((i) => (
                      <div 
                        key={i} 
                        className={`flex-1 rounded-full ${i <= strength ? strengthColors[strength] : 'bg-slate-200 dark:bg-slate-700'} transition-colors duration-300`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock size={18} />}
              {...register('confirmPassword', { 
                validate: value => value === password || 'Passwords do not match'
              })}
              error={errors.confirmPassword?.message as string}
              className="md:col-span-2"
            />
          </div>

          <Button type="submit" className="w-full mt-8" isLoading={isSubmitting}>
            Create Account
          </Button>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-6">
            Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};
