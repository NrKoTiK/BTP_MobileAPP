import { User } from '@/types/User';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";


export default function Screen2() {
    const [userMark, setuserMark] = useState<User[]>([])
    
    const getUserData = async () => {
        const result: string | null = await AsyncStorage.getItem("USERS")
        if (result === null) {
            alert("Nothing in DB")
            return
        }
        else {
            const usersFromDB: User[] = JSON.parse(result) as User[];
            setuserMark(usersFromDB)
        }
    }
    
    useEffect(() => {
        getUserData();
    }, [])

    const markerPressed = (id: number) => { }

    return (
        <View style={styles.container} >
            <MapView style={{ height: "90%", width: "100%" }}
                initialRegion={{
                    latitude: 43.7960426,
                    longitude: -79.353105,
                    latitudeDelta: 100,
                    longitudeDelta: 100
                }}>
                {
                    userMark.map((currItem: User) => {
                        if (currItem.isFavorite === false) {
                            return (
                                <Marker key={currItem.id}
                                    coordinate={{
                                        latitude: currItem.lat,
                                        longitude: currItem.lng,
                                    }}
                                    onPress={() => { markerPressed(currItem.id) }} />
                            )
                        }
                        return (
                            <Marker key={currItem.id}
                                coordinate={{
                                    latitude: currItem.lat,
                                    longitude: currItem.lng,
                                }}
                                pinColor="#FF00FF"
                                onPress={() => { markerPressed(currItem.id) }} />
                        )
                    })
                }
            </MapView>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 8,
        backgroundColor: "white"
    },
})
