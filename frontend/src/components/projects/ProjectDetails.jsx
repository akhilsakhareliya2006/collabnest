import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import Loading from '../common/Loading.jsx';
import MilestoneCard from '../milestones/MilestoneCard.jsx';
import ChatWindow from '../chat/ChatWindow.jsx';
import toast from 'react-hot-toast';
import { USER_ROLES, PROJECT_STATUS } from '../../utils/constants.js';
import certificateApi from '../../services/certificateApi.js';
import CertificateList from '../CertificateList.jsx';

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
      // Prefill college name input from project if available
      setCollegeNameInput(data.project?.collegeName || data.project?.department || '');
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

  const [certificatesVisible, setCertificatesVisible] = useState(false);
  const [refreshCertificatesKey, setRefreshCertificatesKey] = useState(0);
  const [initialPreviewUrl, setInitialPreviewUrl] = useState(null);
  const [generatedList, setGeneratedList] = useState(null);
  const [design, setDesign] = useState('modern');
  const [collegeNameInput, setCollegeNameInput] = useState('');
  const [collegeLogoInput, setCollegeLogoInput] = useState('');
  const [signatureUrlInput, setSignatureUrlInput] = useState('');

  const handleGenerateCertificates = async () => {
    try {
      const payload = { design };
      if (collegeNameInput) payload.collegeName = collegeNameInput;
      if (collegeLogoInput) payload.collegeLogoUrl = collegeLogoInput;
      if (signatureUrlInput) payload.signatureUrl = signatureUrlInput;

      const data = await certificateApi.generateCertificates(id, payload);
      toast.success('Certificates generated successfully');
      setCertificatesVisible(true);
      setRefreshCertificatesKey(k => k + 1);

      // If certificates returned, open first one in preview
      const first = data.certificates && data.certificates.find(c => !c.skipped);
      setGeneratedList(data.certificates || null);
      if (first) {
        const backendBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
        const url = first.url?.startsWith('http') ? first.url : `${backendBase}${first.url}`;
        setInitialPreviewUrl(url);
      }
    } catch (error) {
      // interceptor will show error
    }
  };

  const handleMarkCompleted = async () => {
    try {
      await api.put(`/projects/${id}`, { status: PROJECT_STATUS.COMPLETED });
      toast.success('Project marked as completed');
      fetchProject();
    } catch (error) {
      // Interceptor will handle errors
    }
  };

  if (loading) return <Loading />;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="m-4 space-y-6">
      <div className=" card">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
          <div className="w-full">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2 break-words">
              {project.title}
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
              by {project.owner?.name} • {project.department}
            </p>
          </div>
          <span className={`shrink-0 px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
            project.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            project.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
          }`}>
            {project.status.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-3 mt-4">
          {project.status !== PROJECT_STATUS.COMPLETED && (user?.role === USER_ROLES.FACULTY || user?.role === USER_ROLES.ADMIN) && (
            <button onClick={handleMarkCompleted} className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
              ✅ Mark Completed
            </button>
          )}

          {project.status === PROJECT_STATUS.COMPLETED && (user?.role === USER_ROLES.FACULTY || user?.role === USER_ROLES.ADMIN) && (
            <div className="flex items-center gap-3">
              <input placeholder="College name (optional)" value={collegeNameInput} onChange={(e) => setCollegeNameInput(e.target.value)} className="input-field px-3 py-2 rounded" />
              <button onClick={handleGenerateCertificates} className=" size-12 w-96 inline-flex items-center gap-3 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-sky-700 transition-colors">
                🎓 Generate Certificates
              </button>
            </div>
          )}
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
          <div className="mb-6">
            <button
              onClick={() => navigate(`/projects/${id}/files`)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              📁 View Project Files
            </button>
          </div>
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

      {/* Certificates section */}
      { (certificatesVisible || (user?.role === USER_ROLES.STUDENT && isTeamMember && project.status === PROJECT_STATUS.COMPLETED)) && (
        <div className="card mt-6">
          <h3 className="font-semibold mb-2">Certificates</h3>
          <CertificateList key={refreshCertificatesKey} projectId={id} forProject={user?.role !== USER_ROLES.STUDENT} initialPreviewUrl={initialPreviewUrl} initialList={generatedList} />
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;

