import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

export default function Contact() {
  const handleDownloadCV = () => {
    Linking.openURL('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Me</Text>

      <Text style={styles.contactItem}><Icon name="mail-bulk" size={20} color="#ff004f" /> kathirvelsubbiah2003@gmail.com</Text>
      <Text style={styles.contactItem}><Icon name="phone-square-alt" size={20} color="#ff004f" /> 6383835215</Text>

      <View style={styles.socials}>
        <TouchableOpacity onPress={() => Linking.openURL('https://www.linkedin.com/in/kathirvel-siva-638383s1972/')}>
          <Icon name="linkedin" size={30} color="#ababab" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL('https://github.com/siv1972')}>
          <Icon name="github" size={30} color="#ababab" />
        </TouchableOpacity>
         <TouchableOpacity onPress={() => Linking.openURL('https://facebook.com/profile.php?id=100037913765419')}>
          <Icon name="facebook" size={30} color="#ababab" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cvButton} onPress={handleDownloadCV}>
        <Text style={styles.cvText}>Download CV</Text>
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Your Name" placeholderTextColor="#ccc" />
      <TextInput style={styles.input} placeholder="Your Email" placeholderTextColor="#ccc" />
      <TextInput style={[styles.input, styles.message]} placeholder="Your Message" placeholderTextColor="#ccc" multiline />

      <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>© Kathirvel. Made with ❤️</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#080808',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  contactItem: {
    color: '#ababab',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily:'Times New Roman',
  },
  socials: {
    flexDirection: 'row',
    marginVertical: 20,
    gap: 15,
  },
  cvButton: {
    backgroundColor: '#ff004f',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  cvText: {
    color: '#fff',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#262626',
    color: '#fff',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
  },
  message: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#ff004f',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginVertical: 10,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
  },
  footer: {
    color: '#ababab',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 14,
  },
});
