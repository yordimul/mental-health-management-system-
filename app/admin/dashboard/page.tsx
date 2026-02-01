'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StaffRegistrationForm from '@/components/StaffRegistrationForm';
import StaffList from '@/components/StaffList';


interface User {
    id: string;
    _id?: string;
    firstName: string;
    lastName: string;
    email: string;
    username: string;
    phone: string;
    age: number;
    role: 'admin' | 'doctor' | 'nurse' | 'receptionist';
    isActive: boolean;
    firstLogin: boolean;
    createdAt?: Date;
  }

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('register');
  const [refreshList, setRefreshList] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    
    const userObj: User = JSON.parse(userData);
    setUser(userObj);

    // Redirect if not admin
    if (userObj.role !== 'admin') {
      router.push(`/${userObj.role}/dashboard`);
      return;
    }

    // Redirect to profile update if first login
    if (userObj.firstLogin) {
      router.push('/update-profile');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const handleStaffAdded = () => {
    setRefreshList(prev => prev + 1);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h1 className="ml-2 text-xl font-semibold text-gray-900">Admin Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
              </div>
              
              <button
                onClick={() => router.push('/update-profile')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Profile
              </button>
              
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin-specific content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Welcome Card */}
        <div className="bg-white overflow-hidden shadow rounded-lg mb-6">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-lg font-medium text-gray-900">Hospital Management System</h2>
            <p className="mt-1 text-sm text-gray-600">
              Welcome, {user.firstName}! Manage your hospital staff and system settings.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white shadow-sm border-b">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('register')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'register'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Register Staff
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'manage'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Manage Staff
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              System Reports
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="px-4 py-6 sm:px-0">
          {activeTab === 'register' && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Register New Staff Member</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Add new doctors, nurses, or receptionists to the system.
                </p>
              </div>
              <div className="p-6">
                <StaffRegistrationForm onStaffAdded={handleStaffAdded} />
              </div>
            </div>
          )}

          {activeTab === 'manage' && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Staff Management</h2>
                <p className="mt-1 text-sm text-gray-600">
                  View and manage all hospital staff members.
                </p>
              </div>
              <div className="p-6">
                <StaffList key={refreshList} />
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">System Reports</h2>
                <p className="mt-1 text-sm text-gray-600">
                  View system statistics and reports.
                </p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Staff Statistics</h3>
                    <p className="text-blue-600">View staff count and distribution across roles</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg border border-green-100">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">System Usage</h3>
                    <p className="text-green-600">Monitor system activity and user logins</p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                    <h3 className="text-lg font-semibold text-purple-800 mb-2">Audit Logs</h3>
                    <p className="text-purple-600">View system access and activity logs</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}