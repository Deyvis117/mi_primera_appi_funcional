import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Task = {
  id: string;
  title: string;
};

export default function HomeScreen() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const resetForm = () => {
    setTaskText('');
    setEditingTaskId(null);
  };

  const handleSaveTask = () => {
    const cleanText = taskText.trim();

    if (!cleanText) {
      return;
    }

    if (editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId ? { ...task, title: cleanText } : task
        )
      );
      resetForm();
      return;
    }

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: `${Date.now()}-${Math.random()}`, title: cleanText },
    ]);
    setTaskText('');
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));

    if (editingTaskId === taskId) {
      resetForm();
    }
  };

  const handleEditTask = (task: Task) => {
    setTaskText(task.title);
    setEditingTaskId(task.id);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D8F3DC', dark: '#1B4332' }}
      headerImage={<ThemedView style={styles.headerGraphic} />}>
      <ThemedView style={styles.headerTextBlock}>
        <ThemedText type="title">Mi primera app</ThemedText>
        <ThemedText>Administra tus tareas desde una lista simple.</ThemedText>
      </ThemedView>

      <ThemedView style={styles.formCard} lightColor="#FFFFFF" darkColor="#2D2D2D">
        <ThemedText type="subtitle">
          {editingTaskId ? 'Editar tarea' : 'Agregar tarea'}
        </ThemedText>
        <TextInput
          value={taskText}
          onChangeText={setTaskText}
          placeholder="Agregar tarea"
          placeholderTextColor="#7A7A7A"
          style={styles.input}
        />
        <Pressable style={styles.primaryButton} onPress={handleSaveTask}>
          <ThemedText style={styles.primaryButtonText}>
            {editingTaskId ? 'Guardar cambios' : 'Agregar'}
          </ThemedText>
        </Pressable>
        {editingTaskId ? (
          <Pressable style={styles.secondaryButton} onPress={resetForm}>
            <ThemedText style={styles.secondaryButtonText}>Cancelar edicion</ThemedText>
          </Pressable>
        ) : null}
      </ThemedView>

      <ThemedView style={styles.counterCard} lightColor="#F1F8E9" darkColor="#344E41">
        <ThemedText type="subtitle">Total de tareas: {tasks.length}</ThemedText>
      </ThemedView>

      <ThemedView style={styles.listSection}>
        <ThemedText type="subtitle">Lista de tareas</ThemedText>
        {tasks.length === 0 ? (
          <ThemedView style={styles.emptyState} lightColor="#F8F9FA" darkColor="#2D2D2D">
            <ThemedText>Aun no has agregado tareas.</ThemedText>
          </ThemedView>
        ) : (
          tasks.map((task, index) => (
            <ThemedView
              key={task.id}
              style={styles.taskItem}
              lightColor="#FFFFFF"
              darkColor="#2D2D2D">
              <ThemedView style={styles.taskInfo}>
                <ThemedText type="defaultSemiBold">Tarea {index + 1}</ThemedText>
                <ThemedText>{task.title}</ThemedText>
              </ThemedView>

              <ThemedView style={styles.actionsContainer}>
                <Pressable
                  style={styles.editButton}
                  onPress={() => handleEditTask(task)}>
                  <ThemedText style={styles.actionButtonText}>Editar</ThemedText>
                </Pressable>
                <Pressable
                  style={styles.deleteButton}
                  onPress={() => handleDeleteTask(task.id)}>
                  <ThemedText style={styles.actionButtonText}>Eliminar</ThemedText>
                </Pressable>
              </ThemedView>
            </ThemedView>
          ))
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerGraphic: {
    flex: 1,
    margin: 24,
    borderRadius: 28,
    backgroundColor: '#95D5B2',
    borderWidth: 6,
    borderColor: '#2D6A4F',
  },
  headerTextBlock: {
    gap: 6,
  },
  formCard: {
    gap: 14,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#C8D5B9',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: '#F7FFF7',
    color: '#1B4332',
  },
  primaryButton: {
    backgroundColor: '#2D6A4F',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  secondaryButton: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D6A4F',
  },
  secondaryButtonText: {
    color: '#2D6A4F',
    fontWeight: '600',
  },
  counterCard: {
    padding: 18,
    borderRadius: 18,
  },
  listSection: {
    gap: 12,
  },
  emptyState: {
    padding: 20,
    borderRadius: 18,
  },
  taskItem: {
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  taskInfo: {
    flex: 1,
    gap: 4,
  },
  actionsContainer: {
    gap: 8,
  },
  editButton: {
    backgroundColor: '#3A86FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  deleteButton: {
    backgroundColor: '#BC4749',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
