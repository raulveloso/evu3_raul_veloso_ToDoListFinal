import { API_URL } from "@/constants/config";
import axios, { isAxiosError } from "axios";

export interface LoginPayLoad {
  email: string;
  password: string;
}

export interface LoginResponse {
  succes: boolean;
  data: {
    token: string;
  }
}

export type RegisterPayLoad = LoginPayLoad;

export type RegisterResponse = LoginResponse;

export default function getAuthService() {
  const client = axios.create({
    baseURL: `${API_URL}/auth`,
  });

  async function login(LoginPayLoad: LoginPayLoad): Promise<LoginResponse> {
    try {
      const response = await client.post<LoginResponse>('/login', LoginPayLoad);
      return response.data
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        if (error.response.status === 401) {
          throw new Error('Credenciales invalidas. Por favor verifique su usuario y contraseña.');
        }
      }
      throw new Error('Error al conectar con el servidor.Por favor intente nuevamente más tarde.');
    }
  }

  async function register(RegisterPayLoad: RegisterPayLoad): Promise<RegisterResponse> {
    try {
      const response = await client.post<RegisterResponse>('/register', RegisterPayLoad);
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        if (error.response.status === 409) {
          throw new Error('El correo electrónico ya está registrado. Por favor use otro correo.');
        }
      }
      throw new Error('Error al registrar el usuario. Por favor intente nuevamente más tarde.');
    }
  }
  
  return {
    login,
    register,
  };
} 