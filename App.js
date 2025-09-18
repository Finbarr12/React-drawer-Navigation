import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, View } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "./screens/Home";
import Explore from "./screens/Explore";
import Cart from "./screens/Cart";
import Account from "./screens/Account";
import { NavigationContainer } from "@react-navigation/native";
import DrawerHeader from "./components/DrawerHeader";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={({ route }) => ({
          header: () => <DrawerHeader />,
          drawerStyle: {
            width: "90%",
          },

          drawerActiveTintColor: "#53B175",
          drawerActiveBackgroundColor: "#97f0b8ff",

          drawerIcon: ({ focused }) => {
            if (route.name === "Home") {
              return focused ? (
                <Image source={require("./assets/shop-icon-colored.png")} />
              ) : (
                <Image source={require("./assets/shop-outlined.png")} />
              );
            } else if (route.name === "Explore") {
              return focused ? (
                <Image source={require("./assets/explore-colored.png")} />
              ) : (
                <Image source={require("./assets/explore-outlined.png")} />
              );
            } else if (route.name === "Cart") {
              return focused ? (
                <Image source={require("./assets/cart-colored.png")} />
              ) : (
                <Image source={require("./assets/cart-outlined.png")} />
              );
            } else if (route.name === "Account") {
              return focused ? (
                <Image source={require("./assets/account-colored.png")} />
              ) : (
                <Image source={require("./assets/account-outlined.png")} />
              );
            }
          },
        })}
      >
        <Drawer.Screen name="Home" component={Home} />
        <Drawer.Screen name="Explore" component={Explore} />
        <Drawer.Screen name="Cart" component={Cart} />
        <Drawer.Screen name="Account" component={Account} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
