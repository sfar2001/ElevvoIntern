// src/pages/Overview.js
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import SummaryCard from '../components/SummaryCard';

const Overview = () => {
  // Mock data for summary cards
  const summaryData = [
    { title: 'Total Projects', value: 12, change: '+2', trend: 'up' },
    { title: 'Earnings', value: '$8,450', change: '+12%', trend: 'up' },
    { title: 'Tasks Due', value: 5, change: '-3', trend: 'down' },
    { title: 'Active Clients', value: 8, change: '+1', trend: 'up' },
  ];

  // Mock data for chart
  const earningsData = [
    { name: 'Jan', earnings: 1200 },
    { name: 'Feb', earnings: 1900 },
    { name: 'Mar', earnings: 1500 },
    { name: 'Apr', earnings: 1800 },
    { name: 'May', earnings: 2100 },
    { name: 'Jun', earnings: 1900 },
  ];

  // Mock recent activities
  const recentActivities = [
    { id: 1, project: 'E-commerce Site', action: 'Submitted final deliverables', time: '2 hours ago' },
    { id: 2, project: 'Mobile App', action: 'Received client feedback', time: '1 day ago' },
    { id: 3, project: 'Logo Design', action: 'Started new project', time: '2 days ago' },
    { id: 4, project: 'Website Redesign', action: 'Completed wireframes', time: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryData.map((item, index) => (
          <SummaryCard key={index} {...item} />
        ))}
      </div>

      {/* Charts and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Chart */}
        <div className="bg-white p-4 rounded-lg shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Monthly Earnings</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={earningsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="earnings" fill="#6366F1" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h2>
          <ul className="space-y-4">
            {recentActivities.map((activity) => (
              <li key={activity.id} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <div className="flex items-start">
                  <div className="bg-indigo-100 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{activity.project}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Overview;