import { Car } from "@/types/Car";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";


export default function Index() {

    // state variables for textboxes
    const [modelFromUI, setModelFromUI] = useState<string>("")
    const [licensePlateFromUI, setLicensePlateFromUI] = useState<string>("")

    // state variable for showing a list of cars on the screen.
    // This is sample data and you should modify this code as needed
    const [savedCars, setSavedCars] = useState<Car[]>([
        { licensePlate: "ABC123", model: "Honda CRV", passesRemaining: 5 },
        { licensePlate: "FORD101", model: "Ford F150", passesRemaining: 3 },
        { licensePlate: "BBB456", model: "BYD", passesRemaining: 1 }
    ])
    const prePop = async () => {
        const result: string | null = await AsyncStorage.getItem("CARS")
        if (result === null) {
            await AsyncStorage.setItem("CARS", JSON.stringify(savedCars))
            setSavedCars(savedCars)
        }
        else {
            const parsedCars = JSON.parse(result) as Car[]
            setSavedCars(parsedCars)
        }
    }

    useEffect(() => {
        prePop();
    }, [])
    // Click handler for the ADD CAR button
    const btnAddCarPressed = async (license: string, model: string) => {
        const result = await AsyncStorage.getItem("CARS")
        if (result === null) {
            return
        }
        else {
            const cars = JSON.parse(result) as Car[]
            const newCar: Car = {
                licensePlate: license,
                model: model,
                passesRemaining: 3
            }
            const newArr = [...cars, newCar];
            await AsyncStorage.setItem("CARS", JSON.stringify(newArr))
            setSavedCars(newArr)
        }
    }

    // UI for the screen
    return (
        <View style={styles.container}>
            {/* Form fields */}
            <Text>Enter license plate:</Text>
            <TextInput
                onChangeText={setLicensePlateFromUI}
                value={licensePlateFromUI}
                autoCorrect={false}
                autoCapitalize="none"
                style={styles.tb} />

            <Text>Enter model for car:</Text>
            <TextInput
                onChangeText={setModelFromUI}
                value={modelFromUI}
                autoCorrect={false}
                autoCapitalize="none"
                style={styles.tb} />

            <Button title="Add Car" onPress={() => { btnAddCarPressed(licensePlateFromUI, modelFromUI) }} />

            {/* List of saved cars */}

            <ScrollView style={styles.scrollContainer}>
                {
                    // loop through a list of cars and show them on screen
                    savedCars.map((currItem: Car, index: number) => {
                        return (
                            <View key={currItem.licensePlate} style={styles.row}>
                                {/* car license plate and model */}
                                <Text style={[styles.text, styles.bold]}>License Plate: {currItem.licensePlate}</Text>
                                <Text style={styles.text}>Model: {currItem.model}</Text>

                                {/* horizontal line separating each car */}
                                <View style={styles.divider}></View>
                            </View>
                        )
                    })
                }
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        padding: 16,
    },
    scrollContainer: {
        flex: 5,
        backgroundColor: "white",
    },
    text: {
        fontSize: 18,
        marginVertical: 4,
    },
    bold: {
        fontWeight: "bold",
    },
    row: {

    },
    divider: {
        height: 1,
        borderWidth: 1,
        borderColor: "#ccc",
        marginVertical: 8,
    },
    image: {
        width: 130,
        height: 85,
        borderWidth: 1,
        borderColor: "black",
    },
    tb: {
        fontSize: 18,
        borderColor: "#ccc",
        borderWidth: 1,
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginVertical: 8,
    }
})