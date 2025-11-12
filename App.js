import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import Appindicator2 from './components/Appindicator2';
import ButtonDot from './components/ButtonDot';
import FlatlistComp from './components/FlatlistComp';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.appContainer}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          <View style={styles.section}>
            <Text style={styles.title}>Activity Indicator Examples</Text>
            <Appindicator2 />
          </View>

          <View style={styles.section}>
            <Text style={styles.title}>Button Examples</Text>
            <ButtonDot />
          </View>

          <View style={styles.section}>
            <Text style={styles.title}>FlatList</Text>
            <FlatlistComp />
          </View>

        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  section: {
    marginBottom: 40,
    width: '90%',
    alignItems: 'center',
  },
});
