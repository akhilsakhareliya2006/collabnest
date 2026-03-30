import api from './api.js';

export const getLeaderboardData = async () => {
    const response = await api.get('/leaderboard');
    return response;
};
