// CustomDrawerContent.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CustomDrawerContent({ scrollRefs, navigation }) {
  const items = [
    { label: 'Home', ref: scrollRefs.headerRef },
    { label: 'About Me', ref: scrollRefs.aboutRef },
    { label: 'Services', ref: scrollRefs.serviceRef },
    { label: 'My Work', ref: scrollRefs.portfolioRef },
    { label: 'Contact Me', ref: scrollRefs.contactRef },
  ];

  return (
    <View style={styles.drawerContainer}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.drawerItem}
          onPress={() => {
            if (item.ref && item.ref.current && scrollRefs.scrollRef.current) {
              item.ref.current.measureLayout(
                scrollRefs.scrollRef.current.getScrollableNode(),
                (x, y) => {
                  scrollRefs.scrollRef.current.scrollTo({ y, animated: true });
                  navigation.closeDrawer();
                }
              );
            }
          }}
        >
          <Text style={styles.drawerLabel}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 50,
  },
  drawerItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  drawerLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});
