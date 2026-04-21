import AntDesign from "@expo/vector-icons/AntDesign";
import { Stack, useRouter } from "expo-router";
import { Pressable } from "react-native";

export default function RootLayout() {

  const router = useRouter()

  const headerButtonPressed = () => {
    // go to screen 2
    router.navigate("/screen2")
  }
  
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Permit Management",
          headerRight: () => (
            // When button is header button is pressed, go to screen 2
            <Pressable onPress={headerButtonPressed}>
              <AntDesign name="plus" size={24} color="#007AFF"/>
            </Pressable>            
          ),
        }}
      />
      <Stack.Screen
        name="screen2"
        options={{ title: "Issue Permit" }}
      />
    </Stack>
  );
}