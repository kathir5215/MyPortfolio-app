import React, { useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

const ServiceBox = ({ iconName, title, items }) => {
  // Native driver animations
  const scaleValue = useRef(new Animated.Value(1)).current;
  
  // For background color, we'll use a non-animated approach to avoid the warning
  const [isPressed, setIsPressed] = React.useState(false);

  const handlePressIn = () => { 
    setIsPressed(true);
    Animated.spring(scaleValue, {
      toValue: 1.05,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    setIsPressed(false);
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View
        style={[
          styles.serviceBox,
          {
            transform: [{ scale: scaleValue }],
            backgroundColor: isPressed ? '#ff004f' : '#262626',
          },
        ]}
      >
        <Icon name={iconName} size={40} color="#ff004f" />
        <Text style={styles.serviceTitle}>{title}</Text>
        {items.map((item, idx) => (
          <Text key={idx} style={styles.serviceText}>• {item}</Text>
        ))}
      </Animated.View>
    </Pressable>
  );
};

export default function Services() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Services</Text>
      <View style={styles.serviceList}>
        <ServiceBox
          iconName="code"
          title="Web Design"
          items={['ZOMATO homepage', 'Google Search UI', 'Instagram login']}
        />
        <ServiceBox
          iconName="database"
          title="Database & Backend"
          items={['SQL', 'JDBC', 'Servlet', 'Core Java']}
        />
        <ServiceBox
          iconName="layer-group"
          title="Frameworks"
          items={['Spring Boot', 'Hibernate']}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#080808',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight:'bold'
  },
  serviceList: {
    gap: 20,
  },
  serviceBox: {
    backgroundColor: '#262626',
    padding: 20,
    borderRadius: 10,
  },
  serviceTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 10,
  },
  serviceText: {
    color: '#ababab',
    fontSize: 14,
  },
});
