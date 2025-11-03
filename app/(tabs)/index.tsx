import { Link } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  const handleIncrement = () => setCount((c) => c + 1);
  const handleToggle = () => setOpen((o) => !o);

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Hello, World!</Text>

      <Text>This is a counter: {count}</Text>
      <Pressable style={styles.button} onPress={handleIncrement}>
        <Text style={styles.buttonText}>Increment</Text>
      </Pressable>

      <Text>The toggle is {open ? "ON" : "OFF"}</Text>
      <Pressable style={styles.button} onPress={handleToggle}>
        <Text style={styles.buttonText}>Toggle</Text>
      </Pressable>

      <Text style={{ marginTop: 12 }}>Have a great day!</Text>

      <Link href="/modal" style={styles.button}>
        <Text style={styles.buttonText}>Open Modal</Text>
      </Link>

      <Link href="/login" style={styles.button}>
        <Text style={styles.buttonText}>Logout</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
