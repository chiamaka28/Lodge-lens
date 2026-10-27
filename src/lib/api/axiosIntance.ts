import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';

const backendUrl = import.meta.env.VITE_BACKEND_URL;
console.log('🚀 AXIOS FILE LOADED');

console.log('🌐 BACKEND URL:', backendUrl);

const api = axios.create({
  baseURL: backendUrl,
});

export const apiWithoutInterceptors = axios.create({
  baseURL: backendUrl,
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token!);
  });
  failedQueue = [];
};

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().access;
    console.log('📤 REQUEST:', config.method?.toUpperCase(), config.url);
    console.log('   Token exists?', !!token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('   ✅ Auth header added');
    }
    return config;
  },
  (error) => {
    console.error('❌ REQUEST ERROR:', error);
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('✅ SUCCESS:', response.config.url, response.status);
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if request config exists
    if (!originalRequest) {
      return Promise.reject(error);
    }

    const store = useAuthStore.getState();
    const { refresh, setToken, setRefreshToken, logout } = store;

    console.log('   Is 401?', error.response?.status === 401);
    console.log('   Already retried?', !!originalRequest._retry);
    console.log('   Refresh token exists?', !!refresh);

    // ============================================
    // CRITICAL: Check for 401 errors
    // ============================================
    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log('   🎯 401 DETECTED!');

      // Skip refresh for auth endpoints
      const isAuthEndpoint =
        originalRequest.url?.includes('api/auth/refresh') ||
        originalRequest.url?.includes('users/');
      // originalRequest.url?.includes('/auth/token');

      if (isAuthEndpoint) {
        console.log('   ⏭️ Auth endpoint - skipping refresh');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        return Promise.reject(error);
      }

      // No refresh token available
      if (!refresh) {
        console.log('   ❌ No refresh token - logging out');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        logout();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }

      // Another request is already refreshing
      if (isRefreshing) {
        console.log('   ⏳ Refresh in progress - queuing request');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            console.log('   ✅ Got new token from queue, retrying...');
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => {
            console.log('   ❌ Queue failed:', err.message);
            return Promise.reject(err);
          });
      }

      // Start refresh process
      console.log('   🔄 STARTING REFRESH PROCESS');
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshUrl = '/api/v1/auth/jwt/refresh/';
        console.log('   📡 POST', refreshUrl);
        console.log('   📦 Sending refresh token (first 30):', refresh.substring(0, 30) + '...');

        const res = await apiWithoutInterceptors.post(refreshUrl, {
          refresh: refresh,
        });

        console.log('   ✅ REFRESH SUCCESSFUL!');
        console.log('   📦 Response:', res.data);

        const newAccess = res.data.access;
        const newRefresh = res.data.refresh;

        if (!newAccess) {
          console.error('   ❌ No access token in response!');
          console.log('   Response keys:', Object.keys(res.data));
          throw new Error('No access token in refresh response');
        }

        // Save new tokens
        console.log('   💾 Saving new tokens to store');
        setToken(newAccess);
        if (newRefresh) {
          setRefreshToken(newRefresh);
          console.log('   💾 New refresh token also saved');
        }

        // Process queued requests
        const queueLength = failedQueue.length;
        if (queueLength > 0) {
          console.log('   🔄 Processing', queueLength, 'queued requests');
        }
        processQueue(null, newAccess);

        // Retry original request
        console.log('   🔄 Retrying original request with new token');
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        return api(originalRequest);
      } catch (refreshError: any) {
        console.error('   ❌ REFRESH FAILED!');
        console.error('   Status:', refreshError.response?.status);
        console.error('   Error:', refreshError.response?.data || refreshError.message);

        // Reject all queued requests
        processQueue(refreshError, null);

        // Logout user
        console.log('   🚪 Logging out user');
        // logout();
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
        console.log('   🏁 Refresh process complete');
      }
    } else {
      console.log('   ⏭️ Not a 401 or already retried - passing through');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    }

    return Promise.reject(error);
  },
);

console.log('✅ Interceptors registered successfully');

export default api;
