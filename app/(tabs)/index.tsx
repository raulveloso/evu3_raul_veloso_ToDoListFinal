import { StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Tittle from '../../components/ui/tittle';
import TaskItem from '../../components/task-item';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Task } from '../../constants/types';
import { IconSymbol } from '@/components/ui/icon-symbol';
import NewTask from '@/components/new-task';
import { useAuth } from '@/components/context/auth-context';
import getTodoService from '@/services/todo-service';

export default function HomeScreen() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [creatingNew, setCreatingNew] = useState<boolean>(false);

  const todoService = useMemo(() => user ? getTodoService({ token: user.token }) : null, [user]);

  const fetchTodos = useCallback(async () => {
    if (!user || !todoService) return;
    setLoading(true);
    try {
      const response = await todoService.getTodos();
      setTodos(response.data);
    } catch (error) {
      Alert.alert('Error', (error as Error).message || 'Ocurrió un error al cargar las tareas.');
    } finally {
      setLoading(false);
    }
  }, [user, todoService]);

  useEffect(() => {
    if (user) {
      fetchTodos();
    }
  }, [user, fetchTodos]);

  const onTaskCreated = () => {
    fetchTodos();
    setCreatingNew(false);
  }

  const toggleTodo = async (id: string) => {
    setLoading(true);
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
    
    const updatedTodo = todos.find(todo => todo.id === id);
    if (todoService && updatedTodo !== undefined) {
      updatedTodo.completed = !updatedTodo.completed;
      try {
        await todoService.updateTodo(updatedTodo);
        await fetchTodos();
      } catch (error) {
        Alert.alert('Error', (error as Error).message || 'Ocurrió un error al actualizar la tarea.');
      }
    }
  };

  const removeTodo = async (id: string) => {
    setLoading(true);
    await todoService?.deleteTodo(id);
    await fetchTodos();
  };

  const handleCloseNewTask = () => {
    setCreatingNew(false);
  }

  if (creatingNew) {
    return (
      <NewTask onClose={handleCloseNewTask} onTaskCreated={onTaskCreated} />
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Tittle> Tareas </Tittle>
      {loading && <Tittle>Cargando...</Tittle>}
      {todos.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={toggleTodo}
          onRemove={removeTodo}
          loading={loading}
        />
      ))}
      <TouchableOpacity style={styles.newTaskButton} onPress={() => setCreatingNew(true)}>
        <IconSymbol name="plus.circle.fill" size={35} color="#0baf44ff" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  newTaskButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#000000e5',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  view: {
    marginBottom : 16 
  }
})
