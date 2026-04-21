import { Stack } from "expo-router";

export default function RootLayout() {

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Book List" }} />
      <Stack.Screen name="UpdateScreen" options={{ title: "Update Book" }} />      
    </Stack>
  );
}
