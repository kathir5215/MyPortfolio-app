import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

const MarqueeText = () => {
  const screenWidth = Dimensions.get('window').width;
  const translateX = useRef(new Animated.Value(screenWidth)).current;

  useEffect(() => {
    const animate = () => {
      translateX.setValue(screenWidth); // Start from right
      Animated.timing(translateX, {
        toValue: -screenWidth * 2, // Move left (negative is left)
        duration: 25000,
        useNativeDriver: true,
      }).start(() => animate()); // Loop animation
    };
    animate();
  }, []);

  return (
    <View style={styles.marqueeContainer}>
      <Animated.Text 
        style={[
          styles.marqueeText,
          { transform: [{ translateX }] }
        ]}
      >
       I'm a FullStack Developer 
      </Animated.Text>
       <Text style={styles.title}> {"\n"}Hi,I'm <Text style={styles.highlight}>Kathirvel</Text> {"\n"}From India</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  marqueeContainer: {
    overflow: 'hidden',
    paddingVertical: 10,
    width: '100%',
  },
  marqueeText: {
    color: '#fff',
    fontSize: 18,
    whiteSpace: 'nowrap',
    position: 'absolute',
    fontWeight:'bold' 
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom:50,
  },
  highlight: {
    color: '#ff004f',
  },
});

export default MarqueeText;