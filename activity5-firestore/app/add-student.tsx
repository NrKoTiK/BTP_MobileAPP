import React, { useState } from "react"
import { Button, StyleSheet, Switch, Text, TextInput, View } from "react-native"
import { db } from "../firebaseConfig"
import { addDoc } from "firebase/firestore"
import { collection } from "firebase/firestore"

export default function AddStudent() {
  const [nameFromUI, setNameFromUI] = useState<string>("")
  const [gpaFromUI, setGpaFromUI] = useState<string>("")
  const [isDegreeFromUI, setIsDegreeFromUI] = useState<boolean>(false)


  const btnAddStudent = async () => {

    // Change if name input is empty
    if (nameFromUI.trim() === "") {
      alert("Error: Please enter a student name")
      return
    }

    // Check if a valid number was entered
    const gpaValue = Number(gpaFromUI)
    if (isNaN(gpaValue)) {
      alert("Error: Please enter a number")
      return
    }

    try {
      const docAdded = await addDoc(collection(db, "students"),
        {
          name: nameFromUI,
          gpa: gpaValue,
          isDegree: isDegreeFromUI,
        }
      )
      alert("u gud it work")
    } catch (err) { 
      alert("Error u suck")
      console.log(err)
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          value={nameFromUI}
          onChangeText={setNameFromUI}
          placeholder="Enter student name"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>GPA:</Text>
        <TextInput
          style={styles.input}
          value={gpaFromUI}
          onChangeText={setGpaFromUI}
          placeholder="Enter GPA "
          keyboardType="numeric"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Is a degree student?</Text>
        <Switch
          value={isDegreeFromUI}
          onValueChange={setIsDegreeFromUI}
        />
      </View>
      <Button
        title="Add Student"
        onPress={btnAddStudent}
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

})
