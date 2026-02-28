import { useState } from 'react';
import { useJobs } from '../hooks/useJobs';
import Navbar from '../components/Navbar';
import JobForm from '../components/JobForm';
import api from '../services/api';

const AdminDashboard = () => {
  const { jobs, loading, error, refetch } = useJobs();
  const [successMessage, setSuccessMessage] = useState('');
  const [deleteError, setDeleteError] = useState('');

  const handleJobCreated = () => {
    setSuccessMessage('Job created successfully');
    setTimeout(() => setSuccessMessage(''), 5000);
    refetch();
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await api.delete(`/jobs/${id}`);
      setSuccessMessage('Job deleted successfully');
      setTimeout(() => setSuccessMessage(''), 5000);
      refetch();
    } catch (err) {
      setDeleteError('Failed to delete job. Please try again.');
      setTimeout(() => setDeleteError(''), 5000);
      console.error('Error deleting job:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}

        {deleteError && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {deleteError}
          </div>
        )}

        <div className="mb-8">
          <JobForm onSuccess={handleJobCreated} />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Job Listings</h2>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading jobs...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg">
              {error}
            </div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center">
              No jobs available. Create your first job above!
            </div>
          )}

          {!loading && !error && jobs.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Company
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Location
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800">{job.title}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{job.company}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{job.location}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          {job.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
