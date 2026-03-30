import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../services/api.js';
import ProjectCard from './ProjectCard.jsx';
import Loading from '../common/Loading.jsx';
import { ChartIcon, FolderIcon, SearchIcon } from '../common/Icons.jsx';

const ProjectList = ({ filters = {} }) => {
  const location = useLocation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchProjects();
  }, [page, filters, debouncedSearch]);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        ...filters
      });
      if (debouncedSearch) params.append('search', debouncedSearch);
      

      const data = await api.get(`/projects?${params}`);
      setProjects(data.projects || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      setError(error.response?.data?.error || error.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  if (loading && projects.length === 0) {
    return <Loading />;
  }

  const isStudentBrowse = location.pathname === '/student/browse';
  const isFacultyProjects = location.pathname === '/faculty/projects';

  const heading = isStudentBrowse ? 'Browse Projects' : isFacultyProjects ? 'Faculty Project Oversight' : 'Projects';
  const subtitle = isStudentBrowse
    ? 'Discover active opportunities, open roles, and collaboration options.'
    : isFacultyProjects
    ? 'Track all submissions, monitor quality, and guide teams with faculty insight.'
    : 'Explore and filter available projects.';

  return (
    <div className="m-8 space-y-6">
      <div className={`card ${isFacultyProjects ? 'bg-blue-900/100 from-primary-500 to-primary-600 text-white border-0' : ''}`}>
        <h1 className={`text-3xl font-bold ${isFacultyProjects ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{heading}</h1>
        <p className={`mt-2 ${isFacultyProjects ? 'text-primary-100' : 'text-gray-600 dark:text-gray-400'}`}>{subtitle}</p>
        {isFacultyProjects && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-white/10 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-white">Review Flow</p>
              <p className="mt-1 text-sm">Use search to quickly inspect specific titles or stacks.</p>
            </div>
            <div className="rounded-lg bg-white/10 px-4 py-3 inline-flex items-start gap-2">
              <FolderIcon className="w-4 h-4 mt-0.5" />
              <p className="text-sm">Open any project card to validate team, progress, and scope details.</p>
            </div>
          </div>
        )}
        <div className="mt-5 relative">
          <SearchIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects by title, tech stack, or description..."
            className="input-field flex-1 pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {error ? (
        <div className="card text-center py-12">
          <p className="text-red-600 dark:text-red-400">{error}</p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Please check the backend and refresh.</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No projects found</p>
        </div>
      ) : (
        <>
          {isFacultyProjects && (
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                <ChartIcon className="w-4 h-4" />
                <span className="text-sm font-medium">Showing {projects.length} projects on this page</span>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">Use pagination for more records</span>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center space-x-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <span className="flex items-center px-4">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProjectList;

