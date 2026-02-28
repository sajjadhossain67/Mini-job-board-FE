import { useState, useEffect } from 'react';
import { useJobs } from '../hooks/useJobs';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import JobCard from '../components/JobCard';

const JobListPage = () => {
  const { jobs, loading, error } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
  });

  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    let result = jobs;

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (filters.category) {
      result = result.filter((job) => job.category === filters.category);
    }

    // Apply location filter
    if (filters.location) {
      result = result.filter((job) => job.location === filters.location);
    }

    setFilteredJobs(result);
  }, [jobs, searchTerm, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Job Listings</h1>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <FilterPanel filters={filters} setFilters={setFilters} jobs={jobs} />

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

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center">
            No jobs found matching your criteria.
          </div>
        )}

        {!loading && !error && filteredJobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListPage;
