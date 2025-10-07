import React from "react";
import { View, FlatList, Dimensions, StyleSheet } from "react-native";

import Menue from "../../component/LandingPage/Menue";
import Index from "../../component/LandingPage/Index"; 

const { width } = Dimensions.get("window");

export default function Home({ navigation }) {
  const pages = [
    { id: "1", component: <Menue navigation={navigation} /> },
    { id: "2", component: <Index navigation={navigation} /> },
  ];

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={pages}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        renderItem={({ item }) => (
          <View style={[styles.page, { width }]}>
            {item.component}
          </View>
        )}
        // optional: improve gesture handling
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
});
