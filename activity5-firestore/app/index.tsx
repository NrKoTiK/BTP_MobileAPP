import React, { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import { Student } from "../types/student";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebaseConfig";


export default function Index() {
  const [studentList, setStudentList] = useState<Student[]>([]);

  const btnGetPressed = async () => {
    const querySnapshot = await getDocs(collection(db, "students"));
    const tempArr: Student[] = []
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data());

      const s: Student = {
        id: doc.id,
        name: doc.data().name,
        gpa: doc.data().gpa,
        isDegree: doc.data().isDegree,
      }
      tempArr.push(s)
    });
    setStudentList(tempArr)
  }

  return (
    <View style={styles.container}>
      <Button title="Get Students" onPress={btnGetPressed} />
      <ScrollView>
        {studentList.map((student) => (
          <View
            key={student.id}
            style={{
              padding: 15,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc"
            }}
          >
            <Text>Name: {student.name}</Text>
            <Text>GPA: {student.gpa.toFixed(2)}</Text>
            <Text>Degree Student: {(student.isDegree === true) ? "Yes" : "No"}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    padding: 8,
  }
})
