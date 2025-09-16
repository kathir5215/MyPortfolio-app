import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import MarqueeText from './MarqueeText';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.Total}>
      <MarqueeText />
      <View style={styles.row}>

        <Image
          source={require('./asset/Bike.jpeg')}
          style={styles.background}
        >
        </Image>
      </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'relative',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    backgroundColor: '#080808',    
  },
  // Total:{
  //   marginBottom: 200,
  // },
  row:{
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent  :'center'
  },
  background: {
    width: '62%',
    height: 250,
    borderRadius: 20,
    // marginTop: 2,
    // marginLeft:60,
    borderRadius: 15,
    
    resizeMode: 'cover',
  },
  textContainer: {
    paddingHorizontal: 20,
    alignSelf: 'center',
    width: '100%', // Ensure full width for marquee
  },

  highlight: {
    color: '#ff004f',
  },
});