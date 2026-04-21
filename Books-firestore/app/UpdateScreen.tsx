import React, { useState } from "react"
import { Button, StyleSheet, Switch, Text, TextInput, View } from "react-native"

import { db } from "../firebaseConfig"
import { useLocalSearchParams } from 'expo-router';


export default function AddStudent() {
  const [titleFromUI, setTitleFromUI] = useState<string>("")
  const [authorFromUI, setAuthorFromUI] = useState<string>("")
  const [imageURLFromUI, setImageURLFromUI] = useState<string>("")
  const [checkedOutFromUI, setCheckedOutFromUI] = useState<boolean>(false)
 

  // data from previous screen
  const {docId} = useLocalSearchParams()

  console.log(`DEBUG: Want to update: ${docId}`)

  const btnUpdate = async () => {
    // TODO: Write code to update to firestore
    alert("Updated!")
  }

  return (
    <View style={styles.container}>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          value={titleFromUI}
          onChangeText={setTitleFromUI}
          placeholder="Enter book title"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>GPA:</Text>
        <TextInput
          style={styles.input}
          value={authorFromUI}
          onChangeText={setAuthorFromUI}
          placeholder="Enter book author "          
        />
      </View>

       <View style={styles.inputContainer}>
        <Text style={styles.label}>GPA:</Text>
        <TextInput
          style={styles.input}
          value={imageURLFromUI}
          onChangeText={setImageURLFromUI}
          placeholder="Enter new image"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Is the book checked out?</Text>
        <Switch
          value={checkedOutFromUI}
          onValueChange={setCheckedOutFromUI}
        />
      </View>
      <Button
        title="Update"
        onPress={btnUpdate}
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
