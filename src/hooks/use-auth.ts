import type {
  // User,
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  //   PasswordResetRequest,
  //   PasswordResetResponse,
} from '@/types/auth';
import {
  login,
  //   resetPassword,
  signup,
  //   getCurrentUser,
} from '@/lib/api/auth';
import { useAuthStore,
  //  usePasswordResetStore
   } from '@/stores/authStore';
import { useMutation } from '@tanstack/react-query';
// import { Navigate } from '@tanstack/react-router';
// import { useQuery } from '@tanstack/react-query';
// import { toast } from 'sonner';

export function useSignup() {
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<SignupResponse, Error, SignupRequest>({
    mutationFn: (userData) => signup(userData),
    onSuccess: (data) => {
      setUser(data.user);

      console.log(' Signup successful!');
      console.log('Message:', data.message);
      console.log('User data:', data.user);
    },
    onError: (error) => {
      console.error('Signup failed:', error.message);
    },
  });
}

export function useLogin() {
  const setToken = useAuthStore((state) => state.setToken);
  const setRefreshToken = useAuthStore((state) => state.setRefreshToken);
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: login,
    onSuccess: (response) => {
      const { accessToken, refreshToken } = response.data;

      setToken(accessToken);
      setRefreshToken(refreshToken);
      setIsAuthenticated(true);

      console.log('Login successful!');
      console.log('Logged-in user:', {
        id: response.data.user.id,
        email: response.data.user.email,
        role: response.data.user.role,
      });
      console.log('isAuthenticated:', useAuthStore.getState().isAuthenticated);
    },
    onError: (error) => {
      console.error('Login failed:', error.message);
    },
  });
}

// export function useGetCurrentUser(access: string | null) {
//   const setUser = useAuthStore((state) => state.setUser);
//   return useQuery({
//     queryKey: ['currentUser', access],
//     queryFn: async () => {
//       const user = await getCurrentUser(access);
//       setUser(user);
//       // console.log(user);
//       return user;
//     },
//     enabled: !!access,
//     staleTime: 1000 * 60 * 5,
//     retry: false,
//   });
// }

// export function useResetPassword() {
//   const { setError } = usePasswordResetStore();

//   return useMutation({
//     mutationFn: resetPassword,
//     onSuccess: (data) => {
//       toast(`Password reset successful: ${data.message}`);
//       // console.log('Password reset successful:', data.message);
//     },
//     onError: (error: Error) => {
//       console.error('Password reset failed:', error.message);
//       setError(error.message);
//     },
//   });
// }
