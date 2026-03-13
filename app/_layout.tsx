import { Stack } from "expo-router";

export default function RootLayout() {
  

  
  
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Kezdőlap" }} />
      <Stack.Screen name="rolunk" options={{ title: "Rólunk" }} />
      <Stack.Screen name="kapcsolat" options={{ title: "Kapcsolat" }} />
    </Stack>
  );
}
