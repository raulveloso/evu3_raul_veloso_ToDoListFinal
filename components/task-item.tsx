import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '@/constants/types';
import { IconSymbol } from './ui/icon-symbol';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onRemove }: TaskItemProps) {
  return (
    <View key={task.id} style={styles.container}>
      <TouchableOpacity 
        style={[styles.circle, task.completed && styles.completedCircle]}
        onPress={() => onToggle(task.id)}
      />
      <Text style={[styles.title, task.completed && styles.completedTitle]}>
        {task.title}
      </Text>
      <TouchableOpacity onPress={() => onRemove(task.id)} style={styles.removeButton}>
        <IconSymbol name="trash" size={24} color="#ff3b30" />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  title: {
    fontSize: 18,
  },
  completedTitle: {
    fontSize: 18,
    textDecorationLine: 'line-through',
    color: '#999',
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedCircle: {
    backgroundColor: '#007AFF',
  },
  removeButton: {
    marginLeft: 'auto',
  },
})
