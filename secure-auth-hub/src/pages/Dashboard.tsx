import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Button } from '../components/ui/Button';
import { LogOut, User, Shield, Key, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { user } = useAuth();

  const handleLogout = () => signOut(auth);

  const stats = [
    { label: 'Security Score', value: '98%', icon: Shield, color: 'text-green-600' },
    { label: 'Active Sessions', value: '2', icon: Key, color: 'text-blue-600' },
    { label: 'Notifications', value: '5', icon: Bell, color: 'text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <Shield className="text-white w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-900">AuthHub</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden sm:inline-block">
                {user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4"
            >
              <div className={cn("p-3 rounded-2xl bg-gray-50", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="p-8 flex flex-col md:flex-row items-center gap-8 border-b border-gray-100">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-gray-400" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{user?.displayName || 'Welcome'}</h2>
              <p className="text-gray-500">{user?.email}</p>
              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-100">
                  Verified Account
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-100">
                  Admin Access
                </span>
              </div>
            </div>
            <Button>Edit Profile</Button>
          </div>
          <div className="p-8 bg-gray-50/50">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Account Overview</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center text-sm">
                <span className="text-gray-500">Member since</span>
                <span className="font-medium text-gray-900">May 8, 2026</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center text-sm">
                <span className="text-gray-500">Last login</span>
                <span className="font-medium text-gray-900">Just now</span>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
