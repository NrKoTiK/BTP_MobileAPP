import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tabs } from 'expo-router';
import { Button, Platform } from "react-native";

export default function TabLayout() {

    const resetDB = async () => {
        // NOTE: This function is just to help you debug your AsyncStorage
        // It is not required for the test

        // credit: https://stackoverflow.com/questions/46736268/react-native-asyncstorage-clear-is-failing-on-ios
        const asyncStorageKeys = await AsyncStorage.getAllKeys();
        if (asyncStorageKeys.length > 0) {
            if (Platform.OS === 'android') {
                await AsyncStorage.clear();
            }
            if (Platform.OS === 'ios') {
                await AsyncStorage.multiRemove(asyncStorageKeys);
            }
        }        
        alert("All values in AsyncStorage deleted! see: (tabs)/_layout.tsx")
    }

    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: 'blue',
            headerRight: () => {
                return <Button title="Reset Async Storage" onPress={resetDB} />
            }
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'My Cars',
                    tabBarIcon: ({ color }) => <MaterialCommunityIcons name="car" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="Screen2"
                options={{
                    title: 'Parking Lots',
                    tabBarIcon: ({ color }) => <MaterialCommunityIcons name="car-brake-parking" size={24} color={color} />,
                }}
            />

        </Tabs>
    );
}
