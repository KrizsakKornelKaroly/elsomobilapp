import { Link } from "expo-router";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";


const menuStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16
  },
  button: {
    backgroundColor: "#4A90D9",
    padding: 10,
    borderRadius: 5
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold"
  }
});


export default function Navbar() {
    return (
        <>
            <View style={menuStyles.container}>
                <TouchableOpacity style={menuStyles.button}>
                    <Link href="/">
                        <Text style={menuStyles.buttonText}>Főoldal</Text>
                    </Link>
                </TouchableOpacity>

                <TouchableOpacity style={menuStyles.button}>
                    <Link href="/rolunk">
                        <Text style={menuStyles.buttonText}>Rólunk</Text>
                    </Link>
                </TouchableOpacity>

                <TouchableOpacity style={menuStyles.button}>
                    <Link href="/kapcsolat">
                        <Text style={menuStyles.buttonText}>Kapcsolat</Text>
                    </Link>
                </TouchableOpacity>
            </View>


        </>
    );
}