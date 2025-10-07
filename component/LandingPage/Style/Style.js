import { StyleSheet } from "react-native";

const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6, // Android
  },
  regular: {
    fontFamily: "sans-serif", // 👈 custom font name
    fontSize: 16,
    color: "#2c3e50",
  },
  bold: {
    fontFamily: "sans-serif",
    fontSize: 16,
    color: "#2c3e50",
  },
});

export default GlobalStyles;
