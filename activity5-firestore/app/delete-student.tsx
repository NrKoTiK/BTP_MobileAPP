import React, { useState } from "react"
import { Button, StyleSheet, Text, TextInput, View } from "react-native"
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebaseConfig"

export default function DeleteStudent() {
  const [documentIdFromUI, setDocumentIdFromUI] = useState<string>("")

  const btnDeleteStudent = async () => {
    // Check if document ID is entered
    if (documentIdFromUI.trim() === "") {
      alert("Error: Please enter a document ID")
      return
    }
    await deleteDoc(doc(db, "students", documentIdFromUI));

    alert("student deleted")
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Document ID:</Text>
        <TextInput
          style={styles.input}
          value={documentIdFromUI}
          onChangeText={setDocumentIdFromUI}
          placeholder="Enter document ID"
        />
      </View>

      <Button
        title="Delete Student"
        onPress={btnDeleteStudent}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: "white"
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
})