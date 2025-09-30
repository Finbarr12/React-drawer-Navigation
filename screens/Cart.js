import { View, Text, Image } from "react-native";
import React from "react";
import MapView, { Marker } from "react-native-maps";

const Cart = () => {
  const markers = [
    {
      id: 1,
      title: "Lekki Phase 1",
      description: "Popular residential area",
      coordinate: { latitude: 6.459964, longitude: 3.601521 },
    },
    {
      id: 2,
      title: "Victoria Island",
      description: "Business & nightlife hub",
      coordinate: { latitude: 6.428055, longitude: 3.421944 },
    },
    {
      id: 3,
      title: "Ikeja City Mall",
      description: "Shopping mall in Ikeja",
      coordinate: { latitude: 6.601838, longitude: 3.351486 },
    },
    {
      id: 4,
      title: "University of Lagos",
      description: "Akoka campus",
      coordinate: { latitude: 6.516415, longitude: 3.396736 },
    },
    {
      id: 5,
      title: "National Stadium Lagos",
      description: "Surulere",
      coordinate: { latitude: 6.497222, longitude: 3.360833 },
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ width: "100%", height: "100%" }}
        showsUserLocation
        followUserLocation
      >
        {markers.map((props) => (
          <Marker
            key={props.id}
            title={props.title}
            description={props.description}
            coordinate={props.coordinate}
          >
            <Image
              source={require("../assets/motorbike.png")}
              style={{ width: 40, height: 40, resizeMode: "contain" }}
            />
          </Marker>
        ))}
      </MapView>
    </View>
  );
};

export default Cart;
