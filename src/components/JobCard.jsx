import { useNavigate } from 'react-router-dom';

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h3>
      <p className="text-gray-600 mb-2">
        <span className="font-semibold">Company:</span> {job.company}
      </p>
      <p className="text-gray-600 mb-2">
        <span className="font-semibold">Location:</span> {job.location}
      </p>
      <p className="text-gray-600 mb-4">
        <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          {job.category}
        </span>
      </p>
      <button
        onClick={() => navigate(`/jobs/${job.id}`)}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        View Details
      </button>
    </div>
  );
};

export default JobCard;
