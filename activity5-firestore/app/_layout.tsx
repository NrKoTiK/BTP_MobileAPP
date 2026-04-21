import { Stack, useRouter } from "expo-router";
import { Button, View } from "react-native";

export default function RootLayout() {
  const router = useRouter()

  const addPressed = () => {
    router.navigate("/add-student")
  }
  
  const deletePressed = () => {
    router.navigate("/delete-student")
  }
  
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Student List",  headerRight:()=>{
        return (
          <View style={{ flexDirection: "row" }}>
            <Button title="Add" onPress={addPressed}/>
            <Button title="Delete" onPress={deletePressed}/>
          </View>
        )
      } }} />
      <Stack.Screen name="add-student" options={{ title: "Add Student"}} />
      <Stack.Screen name="delete-student" options={{ title: "Delete Student"}} />
    </Stack>
  );
}
