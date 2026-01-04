// IdkScreen.js
import { View, Text, StyleSheet, Button, Alert } from "react-native";

export default function IdkScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Random Screen</Text>
      <Text style={styles.text}>
        ene huudsand ym bichiy geedc bichih ym oldodgue
      </Text>
      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate("Profile")}
      />
      <Button
        title="Go to Hobbies"
        onPress={() => navigation.navigate("Hobby")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
});
