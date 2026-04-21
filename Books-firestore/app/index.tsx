import React, { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import { Book } from "../types/book";

import { Image } from 'expo-image';
import { useRouter } from "expo-router"

import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebaseConfig"

export default function Index() {

  const router = useRouter()

  const [bookList, setBookList] = useState<Book[]>([]);

  const btnGetPressed = async () => {
    // TODO: Get values from Firestore
     const querySnapshot = await getDocs(query(collection(db, "books")));

     // Create a temporary variable that stores the documents
     const tempArray: Book[] = [];
    
     // Loop through all the documents from firestore
     querySnapshot.forEach((doc) => {
       // For each document, create a Student object
       const s:Book = {
         id: doc.id,             
         title: doc.data().title, 
         author: doc.data().author, 
         checkedOut: doc.data().checkedOut, 
         imageUrl: doc.data().imageUrl 
       }

       // Add the object to an array
       tempArray.push(s);

       // TODO: Update the UI
       setBookList(tempArray)
     })
  }

  const btnUpdatePressed = (selectedId:string) => {
    // TODO: Navigate to next screen and send the document id 
    router.navigate({ pathname: "/UpdateScreen", params:{docId:selectedId}})
  }

  return (
    <View style={styles.container}>
      <Button title="Get Books" onPress={btnGetPressed} />
      <ScrollView>
        {bookList.map((currItem:Book) => (
          <View
            key={currItem.id}
            style={{
              padding: 15,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc"
            }}
          >
            <Image
              style={styles.img}
              source={currItem.imageUrl}           
              contentFit="cover"
              transition={1000}
            />
            <Text>Title: {currItem.title}</Text>
            <Text>Author: {currItem.author}</Text>
            <Text>Checked Out: {(currItem.checkedOut === true) ? "Yes" : "No"}</Text>
            <Button title="Update" onPress={()=>{btnUpdatePressed(currItem.id)}}/>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    padding: 8,
  },
  img: {
    width:50,
    height:100,
  }
})
