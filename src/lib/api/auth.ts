import type {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  //   LoginResponse,
  //   LoginRequest,
  //   PasswordResetRequest,
  //   PasswordResetResponse,
  //   User,
} from '@/types/auth';

export async function signup(userData: SignupRequest): Promise<SignupResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const payload = { ...userData };

  const response = await fetch(`${backendUrl}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to sign up user');
  }

  const data: SignupResponse = await response.json();
  return data;
}

export async function login(userData: LoginRequest): Promise<LoginResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error('Failed to log in');
  }

  const data: LoginResponse = await response.json();
  return data;
}
