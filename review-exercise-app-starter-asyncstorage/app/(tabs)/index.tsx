import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";


import { sampledata } from "@/data/sample";
import { User } from '@/types/User';


// used with expo-image
const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';


export default function Index() {

  const [userUI, setuserUI] = useState<User[]>([]);

  const favoritePressed = async (id: number) => {
    // 1 get async data
    const result: string | null = await AsyncStorage.getItem("USERS")
    if (result === null) {
      return
    }

    //2 convert string to array
    const users = JSON.parse(result) as User[]


    //3 then find the user
    const foundUser = users.findIndex((currItem: User) => {
      return currItem.id === id;
    })
    if (foundUser !== -1) {

      if (users[foundUser].isFavorite === true) {
        alert("Ur a nigger")
        return
      }
      else {
        users[foundUser].isFavorite = true;
        alert("User has been faivourtited")
      }
      await AsyncStorage.setItem("USERS", JSON.stringify(users))
    }
  }
  useEffect(() => {
    prepopdata();
  }, [])


  const prepopdata = async () => {
    const result: string | null = await AsyncStorage.getItem("USERS")
    if (result === null) {
      await AsyncStorage.setItem("USERS", JSON.stringify(sampledata))
      setuserUI(sampledata)
    } else {
      const users = JSON.parse(result) as User[]
      setuserUI(users)
    }
  }

  const resetDatabase = async () => {
    await AsyncStorage.removeItem("KEY_FAVORITES")
    alert("Data deleted: KEY_FAVORITES")
  }

  return (
    <View
      style={{
        flex: 1, paddingHorizontal: 8, backgroundColor: "white"
      }}
    >
      <Button title="ResetDB" onPress={resetDatabase} />

      <ScrollView style={styles.container}>
        {
          userUI.map((currItem: User) => {
            return (
              <View style={styles.row} key={currItem.id}>
                <Image
                  style={styles.image}
                  source={currItem.image}
                  placeholder={{ blurhash }}
                  contentFit="cover"
                  transition={1000}
                />
                <View>
                  <Text style={styles.text}>Name: {currItem.firstName} {currItem.lastName}</Text>
                  <Button title="Favorite" onPress={() => { favoritePressed(currItem.id) }} />
                </View>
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
    padding: 20,
  },
  text: {
    fontSize: 18,
  },
  image: {
    width: 64,
    height: 64,
    borderWidth: 1,
    borderColor: "black"
  },
  row: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 12,
  }
})
