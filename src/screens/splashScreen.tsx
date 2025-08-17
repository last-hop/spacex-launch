import React, { useEffect } from "react";
import { View, Image, StyleSheet, Text } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";

type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
};

const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 5000); 
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={{
          uri: "https://e0.pxfuel.com/wallpapers/14/818/desktop-wallpaper-black-space-iphone-b-dark-space-phone.jpg",
        }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.text}>Welcome to SpaceX</Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    ...StyleSheet.absoluteFillObject, 
  },
  text: {
    fontSize: 34,
    fontWeight: "bold",
    color: "white",
  },
});
