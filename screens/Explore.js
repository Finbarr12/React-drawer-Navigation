import { View, Text, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import * as Location from "expo-location";

const Explore = () => {
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  const getLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setAddress("Permission to access location was denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      console.log(location.coords);
      const { latitude, longitude } = location.coords;

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

      const get_location = await fetch(url).then((res) => {
        return res.json().then((data) => {
          setAddress(data.display_name);
        });
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Explore</Text>
      {loading ? (
        <ActivityIndicator size={80} color="gold" />
      ) : (
        <Text style={{ width: "80%", textAlign: "center", marginTop: 20 }}>
          Your location : {address}
        </Text>
      )}
    </View>
  );
};

export default Explore;
