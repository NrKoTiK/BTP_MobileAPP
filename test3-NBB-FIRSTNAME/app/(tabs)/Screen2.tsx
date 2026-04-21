import { Car } from "@/types/Car";
import { ParkingLot } from "@/types/ParkingLot";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";


export default function Screen2() {

  const [carDetail, setCarDetail] = useState<Car[]>([])
  const [parkingUI, setParkingUI] = useState<ParkingLot[]>([])
  const prePop = async () => {
    const result: string | null = await AsyncStorage.getItem("CARS")
    if (result === null) {
      return;
    }
    else {
      const parsedCars = JSON.parse(result) as Car[]
      setCarDetail(parsedCars)
    }
    fetch("https://parkapi1.vercel.app/api/lots/all")
      .then((response) => response.json())
      .then((data: ParkingLot[]) => setParkingUI(data));
  }

  useEffect(() => {
    prePop();
  }, [])

  const btnPurchasePressed = async (license: string) => {
    const result: string | null = await AsyncStorage.getItem("CARS")
    if (result === null) {
      return
    }
    else {
      const parseCars = JSON.parse(result) as Car[]
      const foundCar = parseCars.findIndex((currItem: Car) => {
        return currItem.licensePlate === license
      })
      if (foundCar !== -1) {
        parseCars[foundCar].passesRemaining -= 1
        await AsyncStorage.setItem("CARS", JSON.stringify(parseCars))
        setCarDetail(parseCars)
      }
    }
  }

  const markerPressed = () => {
  }

  return (
    <View style={styles.container}>

      {/* map with marker */}
      <MapView initialRegion={{
        latitude: 43.79541015625,
        longitude: -79.34928131103516,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
        style={styles.map}
      >
        {
          parkingUI.map((currItem: ParkingLot) => {
            return (
              <Marker
                key={currItem.name}
                coordinate={{
                  latitude: currItem.location.lat,
                  longitude: currItem.location.lng,
                }}
                title={currItem.name}
                onPress={() => { markerPressed() }} />
            )
          })

        }
      </MapView>



      <ScrollView>
        {carDetail.map((currItem: Car) => {
          return (
            <View key={currItem.licensePlate}>
              <Text style={styles.text}>Purchase Parking For: {currItem.licensePlate}</Text>
              <Text style={styles.text}>Passes Remaining: {currItem.passesRemaining}</Text>
              <Button title="Purchase Parking" onPress={() => { btnPurchasePressed(currItem.licensePlate) }} />
            </View>
          )
        })
        }
      </ScrollView>




    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
  },
  map: {
    height: "75%",
    width: "100%",
    marginBottom: 20,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  text: {
    fontSize: 18,
    marginVertical: 4,
  },
  tb: {
    fontSize: 18,
    borderColor: "#ccc",
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 8,
  },
  row: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "space-between"
  },
  image: {
    width: 100,
    borderWidth: 1,
    borderColor: "black",
  }
})