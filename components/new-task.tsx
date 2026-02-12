import { useState } from "react";
import { Alert, View, Text, TouchableOpacity, StyleSheet, TextInput, Image, ScrollView } from "react-native";
import { requestCameraPermissionsAsync, launchCameraAsync } from "expo-image-picker";
import { Accuracy, getCurrentPositionAsync, requestForegroundPermissionsAsync } from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";
import Tittle from "./ui/tittle";
import Button from "./ui/button";
import { Task } from "@/constants/types";
import { useAuth } from "./context/auth-context";
import getTodoService from "@/services/todo-service";


interface NewTaskProps {
  onClose: () => void;
  onTaskCreated: () => void;
}

export default function NewTask({ onClose,onTaskCreated }: NewTaskProps) {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [taskTitle, setTaskTitle] = useState<string>("");
  const [isCapturingPhoto, setIsCapturingPhoto] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const { user } = useAuth();

  async function handleTakePhoto() {
    if (isCapturingPhoto) return

    try {
      setIsCapturingPhoto(true);

      const {status} = await requestCameraPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'No se pudo acceder a la cámara.');
        setIsCapturingPhoto(false);
        return;
      }

      const result = await launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.5,
        aspect: [4, 3],
        exif: false,
      })

      if (!result.canceled && result.assets.length > 0) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.log("Error al tomar la foto", error);
      Alert.alert('Error', 'Ocurrió un error al intentar tomar la foto.');
    } finally {
      setIsCapturingPhoto(false);
    }
  }

  async function handleSaveTask() {
    if (isSaving) return;
    let location = null;

    try {
      setIsSaving(true);

      try {
        const {status} = await requestForegroundPermissionsAsync();
        
        if (status === 'granted') {
          
          const locationResult = await getCurrentPositionAsync({
            accuracy: Accuracy.Balanced
          });
          location = {
            latitude: Number(locationResult.coords.latitude.toFixed(6)),
            longitude: Number(locationResult.coords.longitude.toFixed(6)),
          }
        }
      } catch (locationError) {
        console.error("Error al obtener la ubicación", locationError);
      }

      const newTask: Task = {
        id: Date.now().toString(),
        title: taskTitle,
        completed: false,
        photoUri: photoUri || undefined,
        location: location || undefined,
        userId: user ? user.id : "",
      };
      const todoService = getTodoService({ token: user!.token });
      await todoService.createTodo(newTask);
      onTaskCreated();
    } catch (error) {
      console.log("Error al guardar la tarea", error);
      Alert.alert('Error', 'Ocurrió un error al intentar guardar la tarea.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Tittle>Nueva Tarea</Tittle>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Título de la tarea</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Escribe el título..." 
            placeholderTextColor="#999"
            value={taskTitle}
            onChangeText={setTaskTitle}
          />
        </View>
        <View style={styles.photoSection}>
          <Text style={styles.label}>Portada</Text>
          {photoUri ? (
            <TouchableOpacity onPress={handleTakePhoto}>
              <Image 
                source={{uri: photoUri}} 
                style={{width: "100%", height: 200, borderRadius: 12}}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.emptyPhotoContainer} onPress={handleTakePhoto}>
              <Text style={styles.photoPlaceholderIcon}>📸</Text>
              <Text style={styles.photoPlaceholderText}>Toca para agregar foto</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.buttonContainer}>
          <Button 
            type="primary" 
            text="Crear Tarea" 
            onPress={handleSaveTask}
            disabled={!taskTitle.trim() || isSaving}
            loading={isSaving}
          />
          <Button 
            type="danger" 
            text="Cancelar" 
            onPress={onClose} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  inputContainer: {
    marginBottom: 32,
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#252525ff",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    height: 48,
    borderColor: "#535353ff",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    textAlign: "left",
    fontSize: 18,
    color: "#000000ff",
  },
  photoSection: {
    marginBottom: 32,
  },
  emptyPhotoContainer: {
    width: "100%",
    height: 200,
    borderStyle: "dashed",
    borderWidth: 2,
    borderColor: "#1db954",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(29, 185, 84, 0.1)",
  },
  photoPlaceholderIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  photoPlaceholderText: {
    color: "#1db954",
    fontSize: 14,
    fontWeight: "500",
  },
  buttonContainer: {
    gap: 12,
    marginTop: 16,
  },
});