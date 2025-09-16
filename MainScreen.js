import React, { useRef } from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import Header from './Header';
import About from './About';
import Service from './Service';
import Portfolio from './Portfolio';
import Contact from './Contact';

export default function MainScreen({ navigation }) {
  const scrollRef = useRef(null);
  const headerRef = useRef(null);
  const aboutRef = useRef(null);
  const serviceRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.measureLayout(
      scrollRef.current.getScrollableNode(),
      (x, y) => {
        scrollRef.current.scrollTo({ y, animated: true });
      },
      () => console.log('Error measuring layout')
    );
  };

  // Override drawer items to scroll to sections
  React.useLayoutEffect(() => {
    navigation.setOptions({
      drawerContent: (props) => (
        <View style={styles.drawerContainer}>
          {[
            { label: 'Home', ref: headerRef },
            { label: 'About Me', ref: aboutRef },
            { label: 'Services', ref: serviceRef },
            { label: 'My Work', ref: portfolioRef },
            { label: 'Contact Me', ref: contactRef },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.drawerItem}
              onPress={() => {
                scrollToSection(item.ref);
                navigation.closeDrawer();
              }}
            >
              <Text style={styles.drawerLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ),
    });
  }, [navigation]);

  return (
    <ScrollView ref={scrollRef} style={styles.container}>
      <View ref={headerRef}>
        <Header />
      </View>
      <View ref={aboutRef}>
        <About />
      </View>
      <View ref={serviceRef}>
        <Service />
      </View>
      <View ref={portfolioRef}>
        <Portfolio />
      </View>
      <View ref={contactRef}>
        <Contact />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
  },
  drawerContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 50,
  },
  drawerItem: {
    padding: 15,
  },
  drawerLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});