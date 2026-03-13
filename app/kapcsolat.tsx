import { Link } from "expo-router";
import { Text, View, Image } from "react-native";
import Navbar from "./components/navbar";
import Footer from "./components/footer";


export default function Kapcsolat() {
  return (
    <>
        <Navbar />

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Image source={require("../assets/images/android-icon-monochrome.png")}
                style={{ width: "100%", height: "40%" }} />
            <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#4A90D9" }}>
                Kapcsolat
            </Text>
            <Text style={{ fontFamily: "Arial", fontSize: 18, color: "#2ECC71", marginTop: 8 }}>
                Email:
            </Text>
            <Text style={{ fontFamily: "Arial", fontSize: 18, color: "#2ECC71" }}>
                info@elsomobil.hu
            </Text>

            <Link href="/">
                <Text style={{ fontFamily: "Arial", fontSize: 18, color: "#4A90D9", marginTop: 16 }}>
                    Vissza a főoldalra
                </Text>
            </Link>
        </View>

        <Footer />
    </>
  );
}  