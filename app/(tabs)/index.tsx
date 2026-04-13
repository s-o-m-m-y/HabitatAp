import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Read 10 pages of a book', done: true },
    { id: '2', title: 'Meditate for 5 minutes', done: true },
    { id: '3', title: 'Had fruit for breakfast', done: false },
    { id: '4', title: 'Had a healthy lunch', done: false },
    { id: '5', title: 'Went for a run', done: false },
    { id: '6', title: 'Went to bed before 10PM', done: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.date}>Monday, August 2</Text>
      <Text style={styles.title}>Today, I have:</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => toggleTask(item.id)}
          >
            <Text style={styles.taskText}>{item.title}</Text>
            <Text style={styles.checkbox}>
              {item.done ? '☑️' : '⬜'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  date: {
    color: '#888',
    marginBottom: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  task: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 10,
  },
  taskText: {
    fontSize: 14,
  },
  checkbox: {
    fontSize: 18,
  },
});
