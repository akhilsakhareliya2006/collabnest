import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import Certificate from '../models/Certificate.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { generateCertificatePDF } from '../utils/generateCertificate.js';

// POST /api/certificates/generate/:projectId
export const generateCertificatesForProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    // Accept optional design options from the request body
    const { design, collegeName, signatureUrl, collegeLogoUrl } = req.body || {};
    const project = await Project.findById(projectId).populate('owner teamMembers');

    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    if (project.status !== 'completed') {
      return res.status(400).json({ success: false, error: 'Project is not completed' });
    }

    // Build list of student users: teamMembers (only students)
    const studentIds = (project.teamMembers || []).map(m => m._id.toString());
    // If owner is a student and not included, add
    if (project.owner && project.owner.role === 'student' && !studentIds.includes(project.owner._id.toString())) {
      studentIds.push(project.owner._id.toString());
    }

    const results = [];

    for (const studentId of studentIds) {
      const student = await User.findById(studentId);
      if (!student) continue;

      // Avoid duplicates: check if certificate exists
      const existing = await Certificate.findOne({ student: student._id, project: project._id });
      if (existing) {
        results.push({ student: student.name, url: existing.certificateUrl, skipped: true });
        continue;
      }

      const certificateId = uuidv4();

      const options = {
        facultyName: project.owner?.name,
        design,
        collegeName,
        signatureUrl,
        collegeLogoUrl
      };

      const { filePath, fileName } = await generateCertificatePDF(student, project, certificateId, options);

      // Build public URL (served by /uploads)
      const urlPath = `/uploads/certificates/${fileName}`;

      const cert = await Certificate.create({
        student: student._id,
        project: project._id,
        certificateUrl: urlPath,
        collegeName: collegeName || project.department || process.env.COLLEGE_NAME || '',
        certificateId
      });

      results.push({ student: student.name, url: urlPath, certificateId: cert.certificateId, collegeName: cert.collegeName, skipped: false });
    }

    return res.json({ success: true, certificates: results });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// GET /api/certificates/project/:projectId
export const getCertificatesForProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });

    // Only faculty/admin can view all certificates for a project
    if (req.user.role === 'student') {
      return res.status(403).json({ success: false, error: 'Not authorized' });
    }

    const certs = await Certificate.find({ project: project._id }).populate('student');
    return res.json({ success: true, certificates: certs.map(c => ({ id: c._id, student: c.student.name, url: c.certificateUrl, certificateId: c.certificateId, issuedAt: c.issuedAt })) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// GET /api/certificates/my
export const getMyCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find({ student: req.user._id }).populate('project');
    return res.json({ success: true, certificates: certs.map(c => ({ id: c._id, projectTitle: c.project.title, url: c.certificateUrl, certificateId: c.certificateId, issuedAt: c.issuedAt })) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
