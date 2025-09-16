import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'


const CustomButton = ({title,onPress,backgroundColor='#2790F0'}) => {
  return (
   <TouchableOpacity style = {[styles.button,{backgroundColor}]} onPress={onPress}>
    <Text style ={styles.text}>{title}</Text>
   </TouchableOpacity>
  )
}
  const styles = StyleSheet.create({
    button:{
        color:"yellow",
        marginVertical:10,
        padding:24,
        alignItems:'center',
    },
    text :{
        color:"blue"
    }
  })

export default CustomButton