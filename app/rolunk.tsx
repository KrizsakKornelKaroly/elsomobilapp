import { Link } from "expo-router";
import { TouchableOpacity, Text, Image } from "react-native";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export default function Rolunk() {
    return (
        <>
            <Navbar />

            <Image source={{ uri: "https://media.istockphoto.com/id/1550071750/hu/fot%C3%B3/a-z%C3%B6ld-teafa-elhagyja-a-camellia-sinensis-t-a-bio%C3%BCzemi-napf%C3%A9nyben-friss-fiatal-p%C3%A1ly%C3%A1zati.jpg?s=2048x2048&w=is&k=20&c=N_ruKQtEWfHJtBQSqmno1A5L7D4B7BKTnWmoYV0vKiY=" }}
                style={{ width: "100%", height: "39%" }} />
            <Text style={{ fontFamily: "Arial", fontSize: 24, fontWeight: "bold", color: "#4A90D9", marginTop: 16, textAlign: "center" }}>
                Rólunk
            </Text>
            <Text style={{ fontFamily: "Arial", fontSize: 18, color: "#2ECC71", marginTop: 8, paddingHorizontal: 16, textAlign: "justify", marginBottom: 70 }}>
                Az Első Mobil Kft. egy innovatív vállalat, amely elkötelezett a minőségi mobilalkalmazások fejlesztése iránt. Célunk, hogy felhasználóbarát és funkcionális alkalmazásokat hozzunk létre, amelyek megkönnyítik a mindennapi életet és szórakozást nyújtanak.
            </Text>

            <Footer />
        </>
    );
}