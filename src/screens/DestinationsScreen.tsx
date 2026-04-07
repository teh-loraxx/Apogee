import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DestinationsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Destinations Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  text: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default DestinationsScreen;
