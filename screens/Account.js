import { View, Text, TextInput, Switch } from "react-native";
import React, { use, useState } from "react";
import { Picker } from "@react-native-picker/picker";

const Account = () => {
  const [input, setInput] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [enabled, setEnabled] = useState(false);

  const tooggle_off_on = () => {
    setEnabled(!enabled);
  };
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>{input}</Text>
      <Text>Notifications: {enabled ? "ON" : "OFF"}</Text>
      <TextInput
        style={{
          width: 250,
          height: 40,
          borderWidth: 1,
          borderColor: "gray",
          padding: 10,
          borderRadius: 6,
          marginTop: 7,
        }}
        placeholder="Type here....."
        // value="Jayven"
        // editable={true}
        // keyboardType="twitter"
        // secureTextEntry
        // multiline
        // numberOfLines={100}
        // maxLength={3}
        autoCapitalize="words"
        autoCorrect
        // returnKeyType=""
        // onSubmitEditing={}
        onChangeText={(e) => {
          setInput(e);
        }}
      />
      <Picker
        selectedValue={selectedLanguage}
        onValueChange={(itemValue, itemIndex) => {
          setSelectedLanguage(itemValue);
          console.log(selectedLanguage);
        }}
        style={{
          width: 250,
          height: 50,
          // borderWidth: 1,
          borderColor: "gray",
          marginTop: 10,
          // backgroundColor: "transparent",
        }}
      >
        <Picker.Item label="Java" value="java" />
        <Picker.Item label="JavaScript" value="js" />
        <Picker.Item label="Python" value="py" />
        <Picker.Item label="Php" value="php" />
      </Picker>

      <Switch
        trackColor={{ true: "red", false: "green" }}
        // ios_backgroundColor="gold"
        thumbColor={enabled ? "blue" : "white"}
        onValueChange={tooggle_off_on}
        value={enabled}
      />
    </View>
  );
};

export default Account;
