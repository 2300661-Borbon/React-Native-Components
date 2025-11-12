import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

const ImageOne = () => (
  <View style={styles.container}>
    <Text style={styles.title}>React Native Image Examples</Text>

    <Image
      style={styles.tinyLogo}
      source={require('@expo/snack-static/react-native-logo.png')}
    />

    <Image
      style={styles.tinyLogo}
      source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
    />

    <Image
      style={styles.logo}
      source={{
        uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
      }}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    paddingVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  tinyLogo: {
    width: 50,
    height: 50,
    marginVertical: 5,
  },
  logo: {
    width: 66,
    height: 58,
    marginTop: 10,
  },
});

export default ImageOne;
