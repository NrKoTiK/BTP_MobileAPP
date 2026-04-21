import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import { Permit } from "@/types/Permit";
import { fakeDB } from "@/data/db";
import { useState } from "react"

export default function Index() {

  const [deact, setDeact] = useState<Permit[]>(fakeDB)
  // click handler for the deactivate button
  const btnDeactivatePressed = (id: number) => {
    const foundIndex = fakeDB.findIndex((p) => p.id === id)
    if (foundIndex !== -1) {
      fakeDB[foundIndex].isActive = !fakeDB[foundIndex].isActive;
    }
    //ts is acc gay on bro
    const copy = [...fakeDB]
    setDeact(copy)
  }

  // UI
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        {/* This is an example of the UI code for one (1) parking permit */}
        {deact.map((item: Permit) => {
          return (
            <View style={[styles.permitItem]} key={item.id}>
              {/* left side */}
              <View>
                <Text style={styles.text}>License Plate: {item.licensePlate}</Text>
                <Text style={styles.text}>Duration: {item.duration} hrs</Text>
                <Text style={styles.text}>Fee: ${item.cost}</Text>
                <Text style={styles.text}>Status: {item.isActive ? <Text>ACTIVE</Text> : <Text>INACTIVE</Text>}</Text>
              </View>
              {/* right side */}
              <View>
                {
                  (item.isActive === true && <Button title="Deactivate" onPress={() => btnDeactivatePressed(item.id)} />)
                }
              </View>
            </View>
          )
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    paddingVertical: 2,
  },
  permitItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    padding: 15,
    marginBottom: 10,
  },
});
