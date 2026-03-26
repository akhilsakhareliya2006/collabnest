import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import Loading from '../common/Loading.jsx';
import MilestoneCard from '../milestones/MilestoneCard.jsx';
import ChatWindow from '../chat/ChatWindow.jsx';
import toast from 'react-hot-toast';
import { USER_ROLES, PROJECT_STATUS } from '../../utils/constants.js';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [skillMatch, setSkillMatch] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyMessage, setApplyMessage] = useState('');

  useEffect(() => {
    fetchProject();
    if (user?.role === 'student') {
      fetchSkillMatch();
    }
  }, [id, user]);

  const fetchProject = async () => {
    try {
      const data = await api.get(`/projects/${id}`);
      setProject(data.project);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const fetchSkillMatch = async () => {
    try {
      const data = await api.get(`/projects/${id}/skill-match`);
      setSkillMatch(data.matchPercentage);
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const handleApply = async () => {
    try {
      await api.post(`/join-requests/projects/${id}/join-requests`, { message: applyMessage });
      toast.success('Join request sent successfully!');
      setShowApplyModal(false);
      setApplyMessage('');
      fetchProject();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const isTeamMember = project?.teamMembers?.some(
    member => member._id === user?.id || member.toString() === user?.id
  );

  if (loading) return <Loading />;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {project.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              by {project.owner?.name} • {project.department}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            project.status === PROJECT_STATUS.APPROVED ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            project.status === PROJECT_STATUS.PENDING ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
          }`}>
            {project.status}
          </span>
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-6">{project.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Team Size</p>
            <p className="text-lg font-semibold">{project.teamMembers?.length || 0}/{project.maxTeamSize}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Progress</p>
            <p className="text-lg font-semibold">{project.progress || 0}%</p>
          </div>
          {skillMatch !== null && (
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Skill Match</p>
              <p className="text-lg font-semibold">{skillMatch}%</p>
            </div>
          )}
        </div>

        {project.progress > 0 && (
          <div className="mb-6">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className="bg-blue-900 h-3 rounded-full transition-all"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {project.requiredSkills?.map((skill, index) => (
              <span key={index} className="px-4 py-2 bg-sky-100 dark:bg-black-900 text-black-800 dark:text-black-200 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack?.map((tech, index) => (
              <span key={index} className="px-4 py-2 bg-sky-100 dark:bg-black-900 text-black-800 dark:text-black-200 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Team Members</h3>
          <div className="space-y-2">
            {project.teamMembers?.map((member, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center text-white">
                  {member.name?.charAt(0).toUpperCase()}
                </div>
                <span>{member.name}</span>
                {member._id === project.owner?._id && (
                  <span className="text-xs text-gray-500">(Owner)</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {user?.role === USER_ROLES.STUDENT && 
         !isTeamMember && 
         project.status === PROJECT_STATUS.APPROVED &&
         !project.isClosed && (
          <button
            onClick={() => setShowApplyModal(true)}
              className="   inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg text-white  bg-blue-900 font-medium shadow-md hover:sky-blue-100 hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Apply to Join
          </button>
        )}
      </div>

      {isTeamMember && (
        <>
          <MilestoneCard projectId={id} />
          <ChatWindow projectId={id} />
        </>
      )}

      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold mb-4">Apply to Join Project</h2>
            <textarea
              className="input-field mb-4"
              rows="4"
              placeholder="Why do you want to join this project?"
              value={applyMessage}
              onChange={(e) => setApplyMessage(e.target.value)}
            />
            {skillMatch !== null && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Your skill match: <span className="font-semibold">{skillMatch}%</span>
              </p>
            )}
            <div className="flex space-x-2">
              <button onClick={handleApply} className="btn-primary flex-1">
                Send Request
              </button>
              <button onClick={() => setShowApplyModal(false)} className="btn-secondary flex-1">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;

