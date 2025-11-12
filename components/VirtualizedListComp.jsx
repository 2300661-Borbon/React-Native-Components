import React from 'react';
import { View, VirtualizedList, StyleSheet, Text } from 'react-native';

const getItem = (_data, index) => ({
  id: Math.random().toString(12).substring(2),
  title: `Item ${index + 1}`,
});

const getItemCount = () => 50;

const Item = ({ title }) => (
  <View style={styles.item}>
    <Text style={styles.itemText}>{title}</Text>
  </View>
);

const VirtualizedListComp = () => (
  <View style={styles.container}>
    <Text style={styles.header}>VirtualizedList Example</Text>
    <VirtualizedList
      data={[]}
      initialNumToRender={4}
      renderItem={({ item }) => <Item title={item.title} />}
      keyExtractor={item => item.id}
      getItemCount={getItemCount}
      getItem={getItem}
      contentContainerStyle={styles.listContainer}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    paddingVertical: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  item: {
    backgroundColor: '#f9c2ff',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  itemText: {
    fontSize: 20,
  },
});

export default VirtualizedListComp;
