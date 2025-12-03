import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Tittle from '../../components/ui/tittle';
import TaskItem from '../../components/task-item';
import { useState } from 'react';
import { Task } from '../../constants/types';
import { generateRandomId } from '@/utils/generate-random-id';
import { IconSymbol } from '@/components/ui/icon-symbol';

const initialTodos = [
  { id: generateRandomId(), title: 'Comprar víveres', completed: false },
  { id: generateRandomId(), title: 'Llevar el coche al taller', completed: true },
  { id: generateRandomId(), title: 'Pagar las facturas', completed: false },
  { id: generateRandomId(), title: 'Hacer ejercicio', completed: true },
  { id: generateRandomId(), title: 'Leer un libro', completed: false },
]

export default function HomeScreen() {
  const [todos, setTodos] = useState<Task[]>(initialTodos);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');

  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const removeTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }

  const addTodo = (title: string) => {
    const newTodo: Task = {
      id: generateRandomId(),
      title,
      completed: false,
    };
    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setNewTaskTitle('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <Tittle> Tareas </Tittle>
      {todos.map(todo => (
        <TaskItem key={todo.id} task={todo} onToggle={toggleTodo} onRemove={removeTodo}/>
      ))}    
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Agregar nueva tarea"
          value={newTaskTitle}
          onChangeText={setNewTaskTitle}
          onSubmitEditing={() => addTodo(newTaskTitle)}
        />
        <TouchableOpacity onPress={() => addTodo(newTaskTitle)}>
          <IconSymbol name="plus.circle.fill" size={40} color="#1a9c09ff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 8,
    marginTop: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 40,
  },
});
