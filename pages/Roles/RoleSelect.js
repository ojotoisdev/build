import React, { Component } from "react";
import { View, ScrollView, Text, Dimensions } from "react-native"; // Added Text & Dimensions
import Header from "../../component/LandingPage/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// Define SCREEN_WIDTH (scale removed to keep it simple)
const SCREEN_WIDTH = Dimensions.get("window").width;

export default class RoleSelect extends Component {
  render() {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Header
            showBackButton={true}
            onBackPress={() => this.props.navigation.goBack()}
            showText={true}
          />
          <View style={{ padding: 20 }}>
            {/* Your role selection content goes here */}
            <View>
              <View>
                <Ionicons
                  name="scan"
                  size={SCREEN_WIDTH * 0.06} // fixed undefined SCREEN_WIDTH/scale issue
                  color="#2ecc71"
                />
                <Text>
                  Verify medication for personal use, track your health journey, and contribute to medication safety
                </Text>
              </View>
              <View>
                <View>
                    <Ionicons
                       name="verified"
                       size={SCREEN_WIDTH * 0.06}
                        color="#2ecc71"
                    />
                </View>
                <View></View>
                <View></View>
              </View>
              
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}
