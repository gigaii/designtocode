import React from "react";
import { SafeAreaView, View } from "react-native";
import DS_Text from "../src/design-system/primitives/DS_Text";
import Button from "../src/design-system/components/Button/Button";
import Card from "../src/design-system/components/Card/card";

export default function App() {
  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <View style={{ flex: 1, padding: 20, gap: 16 }}>
          <DS_Text>Your Design System</DS_Text>

          <Card>
            <DS_Text>Cards give you elevated containers.</DS_Text>
          </Card>

          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="lg" loading>Loading</Button>
        </View>
      </SafeAreaView>
  );
}
