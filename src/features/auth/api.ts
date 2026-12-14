import api from "../../api/client";
import type { ApiResponse } from "../../api/types";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  GoogleLoginRequest,
  ChangePasswordRequest,
  ResetPassword,
} from "./types";

export const login = async (
  credentials: LoginRequest,
): Promise<ApiResponse<LoginResponse>> => {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    credentials,
  );

  return response.data;
};

export const googleLogin = async (
  idToken: GoogleLoginRequest,
): Promise<ApiResponse<LoginResponse>> => {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/google",
    idToken,
  );

  return response.data;
};

export const register = async (
  data: RegisterRequest,
): Promise<ApiResponse<RegisterResponse>> => {
  const response = await api.post<ApiResponse<RegisterResponse>>(
    "/auth/register",
    data,
  );

  return response.data;
};

export const forgotPassword = async (
  data: ForgotPasswordRequest,
): Promise<ApiResponse<ForgotPasswordResponse>> => {
  const response = await api.post<ApiResponse<ForgotPasswordResponse>>(
    "/auth/forgot-password",
    data,
  );

  return response.data;
};

export const changePassword = async (data: ChangePasswordRequest) => {
  const response = await api.post("/auth/change-password", data);

  return response.data;
};

export const resetPassword = async (data: ResetPassword) => {
  return api.post("/auth/reset-password", {
    data,
  });
};
