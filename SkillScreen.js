import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator, Alert } from "react-native";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function HobbyScreen() {
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Your collection and document ID
  const collectionName = "hobby";
  const docId = "CQAdG7bxOve4KePxrD46";

  useEffect(() => {
    const loadHobbies = async () => {
      try {
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          const hobbyList = [
            { title: data.hobby1, photo: data.hobby1photo },
            { title: data.hobby2, photo: data.hobby2photo },
            { title: data.Hobby3, photo: data.hobby3photo },
            { title: data.Hobby4, photo: data.hobby4photo },
          ].filter(h => h.title); // remove undefined/null
          setHobbies(hobbyList);
        } else {
          Alert.alert("Мэдээлэл алга байна", "Сонирхолын мэдээлэл олдсонгүй.");
        }
      } catch (error) {
        Alert.alert("Алдаа", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadHobbies();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1, marginTop: 50 }} />;

  if (hobbies.length === 0)
    return <Text style={styles.message}>Сонирхолын мэдээлэл олдсонгүй.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Миний сонирхолууд</Text>

      {hobbies.map((hobby, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.value}>{hobby.title}</Text>
          {hobby.photo && (
            <Image
              source={{ uri: hobby.photo }}
              style={styles.image}
              resizeMode="cover"
            />
          )}
          
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f2f5",
    flexGrow: 1,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#555",
    marginBottom: 5,
  },
  value: {
    fontSize: 18,
    color: "#111",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  message: {
    fontSize: 16,
    padding: 20,
    textAlign: "center",
  },
});
