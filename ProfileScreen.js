import { View, Text, ScrollView, StyleSheet, Button, ActivityIndicator, Alert } from "react-native";
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProfileScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use your specific document ID
  const docId = "DVBKXP59JbZtCdCsvsvj";

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const docRef = doc(db, "users", docId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProfile(docSnap.data());
        } else {
          Alert.alert("Мэдээлэл алга байна", "Профайл олдсонгүй.");
        }
      } catch (error) {
        Alert.alert("Алдаа", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1, marginTop: 50 }} />;

  if (!profile)
    return <Text style={styles.message}>Профайл мэдээлэл олдсонгүй.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Миний тухай</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Нэр</Text>
        <Text style={styles.value}>{profile.name}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Нас</Text>
        <Text style={styles.value}>{profile.age}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Сургууль</Text>
        <Text style={styles.value}>{profile.school}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Дуртай кино</Text>
        <Text style={styles.value}>{profile.favoriteMovie}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="hobby"
          onPress={() => navigation.navigate("Hobby")}
        />
        <Button
          title="idk"
          onPress={() => navigation.navigate("Idk")}
        />
      </View>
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
  },
  buttonContainer: {
    marginTop: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  message: {
    fontSize: 16,
    padding: 20,
    textAlign: "center",
  },
});
