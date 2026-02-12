import { User } from "@/components/context/auth-context"
import { Task } from "@/constants/types"
import AsyncStorage from "@react-native-async-storage/async-storage"

const TODOS_STORAGE_KEY = '@todos_storage_key'
const SESSION_STORAGE_KEY = '@session_storage_key'

export const saveTodosToStorage = async (todos: Task[]) => {
  try {
    const stringfiedTodos = JSON.stringify(todos);
    await AsyncStorage.setItem(TODOS_STORAGE_KEY, stringfiedTodos)

  } catch (error) {
    console.error('Error saving todos to storage', error)
  }
}

export const loadTodosFromStorage = async (): Promise<Task[]> => {
  try {
    const storedTodos = await AsyncStorage.getItem(TODOS_STORAGE_KEY)
    if (storedTodos) {
      return JSON.parse(storedTodos) as Task[]
    }
    return []
  } catch (error) {
    console.error('Error al cargar las tareas desde el almacenamiento local', error);
    return []
  }
} 

export const saveSessionToStorage = async (sessionData: User) => {
  try {
    const stringifiedSession = JSON.stringify(sessionData)
    await AsyncStorage.setItem(SESSION_STORAGE_KEY, stringifiedSession)
  } catch (error) {
    console.error('Error al guardar la sesión en el almacenamiento local', error)
  }
}

export const loadSessionFromStorage = async (): Promise<User | null> => {
  try {
    const storedSession = await AsyncStorage.getItem(SESSION_STORAGE_KEY)
    if (storedSession) {
      return JSON.parse(storedSession) as User
    }
    return null
  } catch (error) {
    console.error('Error al cargar la sesión desde el almacenamiento local', error)
    return null
  }
}

export const clearSessionFromStorage = async () => {
  try {
    await AsyncStorage.removeItem(SESSION_STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing storage', error)
  }
}