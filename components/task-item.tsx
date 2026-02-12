import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '@/constants/types';
import { IconSymbol } from './ui/icon-symbol';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  loading: boolean;
}

export default function TaskItem({ task, onToggle, onRemove, loading }: TaskItemProps) {
  return (
    <View key={task.id} style={styles.container}>
      <TouchableOpacity 
        style={[styles.circle, task.completed && styles.completedCircle]}
        onPress={() => onToggle(task.id)}
        disabled={loading}
      />
      {task.photoUri && (
        <Image
          source={{ uri: task.photoUri }}
          style={styles.photo}
          resizeMode="cover"
        />
      )}
      <View>
        <Text style={[styles.title, task.completed && styles.completedTitle]}>
          {task.title}
        </Text>
        {task.location && (
          <Text style={styles.coordinates}>
          📍 Lat: {task.location.latitude}, Lon: {task.location.longitude}
          </Text>
        )}
      </View>
      <TouchableOpacity style={styles.removeButton} onPress={() => onRemove(task.id) } disabled={loading}>
        <IconSymbol name="trash" size={24} color="#c5332bff" />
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
    padding: 10,
    marginVertical: 4,
    borderRadius: 8,
    margin: 'auto',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#0d7030ff',
    backgroundColor: '#fff',
  },
  photo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 4,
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
    borderColor: '#0d7030ff',
    marginHorizontal: 6,
  },
  completedCircle: {
    backgroundColor: '#1DB954',
  },
  removeButton: {
    marginLeft: 'auto',
  },
  coordinates: {
    fontSize: 12,
    color: '#666',
  },
})
