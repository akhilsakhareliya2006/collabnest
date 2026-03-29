import { useEffect, useState } from 'react';
import certificateApi from '../services/certificateApi.js';
import { API_URL } from '../utils/constants.js';
import Loading from './common/Loading.jsx';

const CertificateList = ({ projectId, forProject = false, initialPreviewUrl = null, initialList = null }) => {
  const [certificates, setCertificates] = useState(initialList || []);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(initialPreviewUrl || null);

  useEffect(() => {
    // If initialList provided, skip fetching once; otherwise fetch from API
    if (!initialList) fetchCertificates();
    // If initial preview URL was given, open it
  }, [projectId]);

  useEffect(() => {
    if (initialPreviewUrl) setPreviewUrl(initialPreviewUrl);
  }, [initialPreviewUrl]);

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      if (forProject && projectId) {
        const data = await certificateApi.getProjectCertificates(projectId);
        setCertificates(data.certificates || []);
      } else {
        const data = await certificateApi.getMyCertificates();
        setCertificates(data.certificates || []);
      }
    } catch (error) {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  if (!certificates || certificates.length === 0) return <div className="mt-4 text-sm text-gray-600">No certificates found.</div>;

  const buildUrl = (c) => {
    if (!c) return '';
    if (c.url && c.url.startsWith('http')) return c.url;
    const backendBase = API_URL.replace(/\/api\/?$/, '');
    return `${backendBase}${c.url}`;
  };

  return (
    <>
      <div className="mt-4 space-y-3">
        {certificates.map((c) => (
          <div key={c.id || c.certificateId} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded shadow">
            <div>
              <div className="font-medium">{c.student || c.projectTitle}</div>
              <div className="text-xs text-gray-500">Issued: {c.issuedAt ? new Date(c.issuedAt).toLocaleDateString() : '—'}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setPreviewUrl(buildUrl(c))} className="px-3 py-1 bg-gray-100 text-gray-900 rounded hover:bg-gray-200">View</button>
              <a href={buildUrl(c)} target="_blank" rel="noreferrer" className="btn-primary px-3 py-1 rounded">Download</a>
            </div>
          </div>
        ))}
      </div>

      {previewUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl h-[80vh] rounded shadow-lg overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b">
              <div className="font-semibold">Certificate Preview</div>
              <div className="flex items-center gap-2">
                <button onClick={() => { const w = document.getElementById('cert-preview-iframe')?.contentWindow; if (w) w.print(); }} className="px-3 py-1 bg-green-600 text-white rounded">Print</button>
                <a href={previewUrl} target="_blank" rel="noreferrer" className="px-3 py-1 bg-blue-600 text-white rounded">Open in new tab</a>
                <button onClick={() => setPreviewUrl(null)} className="px-3 py-1 bg-red-600 text-white rounded">Close</button>
              </div>
            </div>
            <iframe id="cert-preview-iframe" src={previewUrl} title="certificate-preview" className="w-full h-full" />
          </div>
        </div>
      )}
    </>
  );
};

export default CertificateList;
