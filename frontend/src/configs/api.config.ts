const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      LOGOUT: '/auth/logout',
      STATUS: '/auth/status',
    },
    USER: {
      PROFILE: '/user/profile',
      UPDATE: '/user/update',
    },
    HEALTH: '/health',
  },
  TIMEOUT: 10000,
};

export default API_CONFIG;
