import { Text, View, Button, StyleSheet, Alert} from "react-native";

export default function Index() {
  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          flexDirection: "row"
        }}>

        <View style={{ backgroundColor: "#4A90D9", padding: 16, width: "50%", height: "50%", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#FFFFFF" }}>
            Cirmos
          </Text>
          <Button title="Részletek" onPress={() => Alert.alert("Cirmos részletei")} />
        </View>

        <View style={{ backgroundColor: "#2ECC71", padding: 16, width: "50%", height: "50%", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#1A1A2E" }}>
            Cica
          </Text>
          <Button title="Részletek" onPress={() => Alert.alert("Cica részletei")} />
        </View>

        <View style={{ backgroundColor: "#F39C12", padding: 16, width: "50%", height: "50%", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#4A235A" }}>
            Hajj
          </Text>
          <Button title="Részletek" onPress={() => Alert.alert("Hajj részletei")} />
        </View>

        <View style={{ backgroundColor: "#8E44AD", padding: 16, width: "50%", height: "50%", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#F9E79F" }}>
            Vaj
          </Text>
          <Button title="Részletek" onPress={() => Alert.alert("Vaj részletei")} />
        </View>

      </View>
    </>
  );
}

const styles = StyleSheet.create({
  szoveg: {
    fontFamily: "Arial",
    fontSize: 24,
    fontWeight: "bold",
    color: "darkblue"
  },
  szoveg2: {
    fontFamily: "Arial",
    fontSize: 18,
    color: "darkgreen"
  }
}); 
