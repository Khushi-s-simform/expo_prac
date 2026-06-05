import { Directory, File, Paths } from "expo-file-system";
import { fetch } from "expo/fetch";
import React, { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

const notesDir = new Directory(Paths.document, "Notes");

const FileSystemModule = () => {
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<(Directory | File)[]>([]);

  useEffect(() => {
    initializeDirectory();
  }, []);

  const initializeDirectory = async () => {
    try {
      if (!notesDir.exists) {
        notesDir.create();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreate = async () => {
    try {
      const file = new File(notesDir, "notes.txt");
      if (!file.exists) {
        file.create();
      }
      file.write(`Hello today is this date ${new Date().toLocaleString()}`);
      setContent(file.textSync());
      console.log("Created:", file.uri);
    } catch (error) {
      console.log(error);
    }
  };

  const handleShowNotes = () => {
    try {
      const items = notesDir.list();
      setFiles(items);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch("https://pdfobject.com/pdf/sample.pdf");
      const pdf = new File(notesDir, "sample.pdf");
      if (!pdf.exists) {
        pdf.create();
      }
      pdf.write(await response.bytes());
      console.log("Downloaded:", pdf.uri);
      handleShowNotes();
    } catch (error) {
      console.log(error);
    }
  };

  function printDirectory(directory: Directory, indent: number = 0) {
    console.log(`${" ".repeat(indent)} + ${directory.name}`);
    const contents = directory.list();
    for (const item of contents) {
      if (item instanceof Directory) {
        printDirectory(item, indent + 2);
      } else {
        console.log(
          `${" ".repeat(indent + 2)} - ${item.name} (${item.size} bytes)`
        );
      }
    }
  }

  try {
    printDirectory(new Directory(Paths.cache));
  } catch (error) {
    console.error(error);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Expo FileSystem</Text>
      <View style={styles.actions}>
        <Button title="Create Note" onPress={handleCreate} />
        <Button title="Show Notes" onPress={handleShowNotes} />
        <Button title="Download PDF" onPress={handleDownload} />
        <Button
          title="Print Directory"
          onPress={() => printDirectory(notesDir)}
        />
      </View>
      <View style={styles.contentCard}>
        <Text style={styles.sectionTitle}>Note Content</Text>
        <Text style={styles.content}>{content || "No note loaded"}</Text>
      </View>
      <View style={styles.filesCard}>
        <Text style={styles.sectionTitle}>Files</Text>
        {files.length === 0 ? (
          <Text style={styles.empty}>No files found</Text>
        ) : (
          files.map((item) => (
            <View key={item.uri} style={styles.fileItem}>
              <Text style={styles.fileName}>{item.name}</Text>
              <Text style={styles.fileUri} numberOfLines={1}>
                {item.uri}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

export default FileSystemModule;

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
    backgroundColor: "#0F172A",
    flexGrow: 1,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 24,
  },

  actions: {
    gap: 12,
    marginBottom: 24,
  },

  contentCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
  },

  filesCard: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 14,
  },

  content: {
    fontSize: 15,
    lineHeight: 24,
    color: "#CBD5E1",
  },

  empty: {
    color: "#94A3B8",
    fontSize: 15,
    textAlign: "center",
    paddingVertical: 20,
  },

  fileItem: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    marginBottom: 14,
  },

  fileAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  fileAvatarText: {
    fontSize: 24,
  },

  fileInfo: {
    flex: 1,
  },

  fileName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },

  fileUri: {
    fontSize: 12,
    color: "#94A3B8",
  },

  button: {
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  createButton: {
    backgroundColor: "#3B82F6",
  },

  showButton: {
    backgroundColor: "#6366F1",
  },

  downloadButton: {
    backgroundColor: "#10B981",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
