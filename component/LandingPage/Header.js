import React, { Component } from "react";
import { View, TouchableOpacity, Platform, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TrustWalletIcon from "../svg/TrustwalletIcon";
import { colors, fonts } from '../../component/LandingPage/Style/Theme'; // adjust the path


export default class Header extends Component {
  render() {
    const { showBackButton, onBackPress, showText } = this.props;

    return (
      <View style={styles.head}>
        {/* Back Button */}
        {showBackButton && onBackPress && (
          <TouchableOpacity
            onPress={onBackPress}
            style={{
              position: "absolute",
              left: 10,
              top: 0, // roughly center vertically within header
              zIndex: 20,
              marginLeft: 30,
              marginTop: 25
            }}
          >
            <Ionicons name="arrow-back" size={24} color={colors.textColor}  />
          </TouchableOpacity>
        )}

        <View style={styles.logoContainer}>
          <TrustWalletIcon width={40} height={40} strokeColor={colors.primary} />
        </View>

        {/* Conditional Text */}
        {showText && (
          <Text style={styles.headerText}>
            Select your role to personalize your medication verification experience
          </Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  head: {
    height: 190,
    padding: 30,
    width: "100%",
    backgroundColor: "#cbd1cf",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 12 },
      android: { elevation: 12 },
      web: { boxShadow: "0px 8px 25px rgba(0,0,0,0.35)" },
    }),
    zIndex: 10,
  },
  headerText:{
    textAlign: "center",
    marginBottom: 20,
    marginTop:20,
    ...fonts.regular, // ✅ apply font from theme
    color: colors.textLight,
  },
  logoContainer: {
    width: 70,
    height: 70,
    marginTop: 55,
    borderRadius: 60,
    backgroundColor: "#c8f1f380",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
      android: { elevation: 6 },
      web: { boxShadow: "0px 4px 15px rgba(0,0,0,0.25)" },
    }),
  },
});
