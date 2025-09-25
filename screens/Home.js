import { View, Text, ActivityIndicator, Button } from "react-native";
import React, { useState } from "react";
import * as Progress from "react-native-progress";

const Home = () => {
  const [progress, setProgress] = useState(0);

  const increaseProgress = () => {
    if (progress < 1) {
      setProgress(progress + 0.01);
    } else {
      setProgress(0);
    }
  };

  setInterval(increaseProgress, 100);
  return (
    <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      <Progress.Circle size={90} progress={progress} />
      <Text style={{ marginTop: 13 }}>{Math.floor(progress * 100)}%</Text>
      <Button title="Increase Progress" onPress={increaseProgress} />
    </View>
  );
};

export default Home;
