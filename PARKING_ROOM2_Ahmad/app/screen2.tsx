import { useState } from "react"
import { Button, StyleSheet, Text, TextInput, View } from "react-native"
import { fakeDB } from "@/data/db"
import { Permit } from "@/types/Permit"

export default function Screen2() {

  // state variables for the form
  const [licensePlateFromUI, setLicensePlate] = useState<string>("")
  const [durationFromUI, setDurationFromUI] = useState<string>("")
  const [message, setMessage] = useState<string>("")

  // button click handler
  const addPermitPressed = () => {
    const existingPermit = fakeDB.find((p) => p.licensePlate === licensePlateFromUI && !p.isActive);
    const existingActivePermit = fakeDB.find((p) => p.licensePlate === licensePlateFromUI && p.isActive);
    const duration = parseInt(durationFromUI);
    const cost = duration * 5.50;

    if (existingActivePermit) {
      setMessage(`Failed for License Plate: ${licensePlateFromUI}`)
    }
    else if (existingPermit) {
      existingPermit.isActive = true
      existingPermit.cost = cost
      existingPermit.duration = duration
      setMessage(`Permit Reactivated. Duration Updated: ${durationFromUI} for License Plate: ${licensePlateFromUI}`)
    }
    else {
      // generates a random number between 0-9999
      const randomNumber = Math.floor(Math.random() * 10000)
      const duration = parseInt(durationFromUI);
      const cost = duration * 5.50;

      const newPermit: Permit =
      {
        id: randomNumber,
        licensePlate: licensePlateFromUI,
        duration: duration,
        cost: cost,
        isActive: true
      }
      fakeDB.push(newPermit);
      // demos which state variable are connected to each text box
      setMessage(`Random num: ${randomNumber}. License: ${licensePlateFromUI}. Duration: ${durationFromUI}`)
    }
  }

  // UI
  return (
    <View style={styles.container}>
      <Text style={styles.textLabel}>License Plate</Text>
      <TextInput
        style={styles.tb}
        value={licensePlateFromUI}
        onChangeText={setLicensePlate}
        placeholder="Enter license plate"
      />
      <Text style={styles.textLabel}>Duration (Hours)</Text>
      <TextInput
        style={styles.tb}
        value={durationFromUI}
        onChangeText={setDurationFromUI}
        placeholder="Enter duration in hours"
      />

      <Button title="Issue Permit" onPress={addPermitPressed} />
      <Text style={styles.errorMessage}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },
  textLabel: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  tb: {
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    backgroundColor: "white",
    marginBottom: 15,
  },
  errorMessage: {
    fontSize: 20,
    color: "rgb(194, 54, 22)",
    paddingVertical: 8,
  }
})