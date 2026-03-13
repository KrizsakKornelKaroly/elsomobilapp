import { View, Text, StyleSheet } from "react-native";

const footerStyles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#4A90D9",
        alignItems: "center",
        marginBottom: 50,
        borderBottomColor: "#000000",
        borderBottomWidth: 2
    },
    text: {
        color: "#FFFFFF",
        fontSize: 14
    }
});

export default function Footer() {
    return (
        <>  
            <View style={footerStyles.container}> 
                <Text style={footerStyles.text}>
                    © 2024 Első Mobil Kft. Minden jog fenntartva.
                </Text>
            </View>
        </>
    );
}