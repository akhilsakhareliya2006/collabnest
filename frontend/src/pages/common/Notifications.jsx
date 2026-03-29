import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import Loading from '../../components/common/Loading.jsx';
import toast from 'react-hot-toast';
import { getSocket } from '../../services/socket.js';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const data = await api.get('/notifications');
      setNotifications(data.notifications || []);
    } catch (error) {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      toast.success('Marked as read');
      fetchNotifications();
    } catch (error) {
      // handled by interceptor
    }
  };

  useEffect(() => {
    fetchNotifications();

    const socket = getSocket();
    if (!socket) return;

    const handleStatusUpdate = (payload) => {
      toast.success(`${payload.notification.title}: ${payload.notification.message}`);
      setNotifications((prev) => [payload.notification, ...prev]);
    };

    socket.on('project-status-updated', handleStatusUpdate);

    return () => {
      socket.off('project-status-updated', handleStatusUpdate);
    };
  }, []);

  if (loading) return <Loading />;

  return (
    <div className=" m-4 space-y-6 p-4">
      <h1 className="text-3xl font-bold">Notifications</h1>

      {notifications.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div key={notification._id} className={`card p-4 ${notification.isRead ? 'bg-gray-100 dark:bg-gray-800' : 'bg-white dark:bg-gray-900 border border-blue-500/40'}`}>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-semibold">{notification.title}</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{notification.message}</p>
                  <p className="text-xs text-gray-500">{new Date(notification.createdAt).toLocaleString()}</p>
                </div>
                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification._id)}
                    className="text-xs px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
