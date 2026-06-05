import * as SecureStore from "expo-secure-store";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function SecureStoreModule() {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [storedValue, setStoredValue] = useState("");
  const handleSave = async () => {
    if (!key.trim() || !value.trim()) {
      Alert.alert("Missing Information", "Please enter both key and value.");
      return;
    }
    await SecureStore.setItemAsync(key, value, {
      //   requireAuthentication: true,
      //   authenticationPrompt: "Need Your Biometrics For Getting Value",
    });
    setKey("");
    setValue("");
    Alert.alert("Success", "Value stored securely.");
  };

  const handleGet = async () => {
    if (!searchKey.trim()) {
      Alert.alert("Missing Key", "Please enter a key.");
      return;
    }
    const result = await SecureStore.getItemAsync(searchKey);
    if (!result) {
      Alert.alert("Not Found", "No value exists for this key.");
      setStoredValue("");
      return;
    }
    setStoredValue(result);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>🔐 Secure Store</Text>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Save Secure Data</Text>
        <TextInput
          placeholder="Enter Key"
          placeholderTextColor="#64748B"
          value={key}
          onChangeText={setKey}
          style={styles.input}
        />
        <TextInput
          placeholder="Enter Value"
          placeholderTextColor="#64748B"
          value={value}
          onChangeText={setValue}
          style={styles.input}
        />
        <Pressable
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Save Securely</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Retrieve Data</Text>
        <TextInput
          placeholder="Enter Key"
          placeholderTextColor="#64748B"
          value={searchKey}
          onChangeText={setSearchKey}
          style={styles.input}
        />
        <Pressable
          style={[styles.button, styles.fetchButton]}
          onPress={handleGet}
        >
          <Text style={styles.buttonText}>Fetch Value</Text>
        </Pressable>
      </View>
      {storedValue.length > 0 && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Stored Value</Text>
          <Text style={styles.resultValue}>{storedValue}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  contentContainer: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  input: {
    backgroundColor: "#334155",
    borderRadius: 14,
    height: 54,
    paddingHorizontal: 16,
    color: "#FFFFFF",
    fontSize: 15,
    marginBottom: 12,
  },

  button: {
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  saveButton: {
    backgroundColor: "#3B82F6",
  },

  fetchButton: {
    backgroundColor: "#10B981",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  resultCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 18,
    marginTop: 6,
  },

  resultTitle: {
    color: "#93C5FD",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  resultValue: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 24,
  },
});
