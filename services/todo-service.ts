import { API_URL } from "@/constants/config";
import { Task } from "@/constants/types";
import axios, { isAxiosError } from "axios";

export interface GetTodosResponse {
  success: boolean;
  data: Task[];
  count: number;
}

function handleAxiosError(error: unknown): never {
  if (isAxiosError(error) && error.response) {
    if (error.response.status === 401) {
      throw new Error('No autorizado. Por favor, inicie sesión de nuevo.');
    }
  }
  console.error('Error al conectar con el servidor', error);
  throw new Error('Error al conectar con el servidor. Por favor, intente nuevamente más tarde');
}

export default function getTodoService({ token }: { token: string }) {
  const client = axios.create({
    baseURL: API_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  async function getTodos(): Promise<GetTodosResponse> {
    try {
      const response = await client.get<GetTodosResponse>('/todos');
      return response.data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  async function createTodo(task: Task): Promise<void> {
    try {
      await client.post('/todos', task);
    } catch (error) {
      handleAxiosError(error);
    }
  }

  async function deleteTodo(id: string): Promise<void> {
    try {
      await client.delete(`/todos/${id}`);
    } catch (error) {
      handleAxiosError(error);
    }
  }

  async function updateTodo(task: Task): Promise<void> {
    try {
      await client.put(`/todos/${task.id}`, task);
    } catch (error) {
      handleAxiosError(error);
    }
  }

  return {
    getTodos,
    createTodo,
    deleteTodo,
    updateTodo,
  }
}