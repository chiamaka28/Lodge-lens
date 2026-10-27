export type Role = 'ADMIN' | 'LODGE_OWNER' | 'STUDENT';

export interface SignupRequest {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  role: 'LODGE_OWNER' | 'STUDENT';
}

export interface User {
  id: string | number;
  email: string;
  firstname: string;
  lastname: string;
  role: Role;
  is_active?: boolean;
}

export interface SignupResponse {
  message: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}

export interface PasswordResetRequest {
  currentPasword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface PasswordResetResponse {
  message: string;
}

// export interface NewPasswordRequest {
//   email: string;
//   otp: string;
//   new_password: string;
// }

// export interface NewPasswordResponse {
//   message: string;
// }
