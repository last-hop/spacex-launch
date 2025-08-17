import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import InfiniteLaunchList from '../components/infiniteList';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <InfiniteLaunchList />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding:"2%"
  },
  heading: {
    marginTop:"10%",
    marginBottom:"5%",
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
