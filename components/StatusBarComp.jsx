import React, { useState } from 'react';
import { Button, Platform, StatusBar, StyleSheet, Text, View } from 'react-native';

const STYLES = ['default', 'dark-content', 'light-content'];
const TRANSITIONS = ['fade', 'slide', 'none'];

const StatusBarComp = () => {
  const [hidden, setHidden] = useState(false);
  const [statusBarStyle, setStatusBarStyle] = useState(STYLES[0]);
  const [statusBarTransition, setStatusBarTransition] = useState(TRANSITIONS[0]);

  const changeStatusBarVisibility = () => setHidden(!hidden);

  const changeStatusBarStyle = () => {
    const nextIndex = (STYLES.indexOf(statusBarStyle) + 1) % STYLES.length;
    setStatusBarStyle(STYLES[nextIndex]);
  };

  const changeStatusBarTransition = () => {
    const nextIndex = (TRANSITIONS.indexOf(statusBarTransition) + 1) % TRANSITIONS.length;
    setStatusBarTransition(TRANSITIONS[nextIndex]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StatusBar Examples</Text>

      <StatusBar
        animated={true}
        backgroundColor="#61dafb"
        barStyle={statusBarStyle}
        showHideTransition={statusBarTransition}
        hidden={hidden}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.textStyle}>
          <Text style={styles.label}>Visibility: </Text>
          {hidden ? 'Hidden' : 'Visible'}
        </Text>
        <Text style={styles.textStyle}>
          <Text style={styles.label}>Style: </Text>
          {statusBarStyle}
        </Text>
        {Platform.OS === 'ios' && (
          <Text style={styles.textStyle}>
            <Text style={styles.label}>Transition: </Text>
            {statusBarTransition}
          </Text>
        )}
      </View>

      <View style={styles.buttonsContainer}>
        <Button title="Toggle Visibility" onPress={changeStatusBarVisibility} />
        <View style={styles.separator} />
        <Button title="Change Style" onPress={changeStatusBarStyle} />
        {Platform.OS === 'ios' && (
          <>
            <View style={styles.separator} />
            <Button title="Change Transition" onPress={changeStatusBarTransition} />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    paddingVertical: 20,
    backgroundColor: '#ECF0F1',
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: 15,
  },
  textStyle: {
    textAlign: 'center',
    marginVertical: 4,
    fontSize: 16,
  },
  label: {
    fontWeight: '600',
  },
  buttonsContainer: {
    width: '80%',
  },
  separator: {
    height: 10,
  },
});

export default StatusBarComp;
