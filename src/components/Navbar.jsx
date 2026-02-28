import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold hover:text-blue-200">
            Mini Job Board
          </Link>
          <div className="flex space-x-4">
            <Link
              to="/"
              className="px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Jobs
            </Link>
            <Link
              to="/admin"
              className="px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
