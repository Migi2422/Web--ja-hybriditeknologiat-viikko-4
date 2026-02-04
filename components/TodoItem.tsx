import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface TodoItemProps {
  text: string;
  done: boolean;
  onPress: () => void;
}

export default function TodoItem({ text, done, onPress }: TodoItemProps) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={[styles.text, done && styles.done]}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  text: {
    fontSize: 16,
  },
  done: {
    textDecorationLine: "line-through",
    color: "#999",
  },
});
