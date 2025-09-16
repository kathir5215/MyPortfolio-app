import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const tabs = ['Skills', 'Experience', 'Education'];

export default function About() {
  const [activeTab, setActiveTab] = useState('Skills');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Me</Text>
      <View style={styles.row}>
        <Image source={require('./asset/Coat.jpg')} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.text}>
            FullStack Developer | HTML | CSS | JavaScript | React.js | React Native| Core Java | SQL | Advanced Java | Hibernate | Spring Boot
          </Text>
          <View style={styles.tabs}>
            {tabs.map(tab => (
              <TouchableOpacity 
                key={tab} 
                onPress={() => setActiveTab(tab)}
                style={styles.tabButton}
              >
                <Text style={[
                  styles.tabText, 
                  activeTab === tab && styles.activeTabText
                ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.tabContent}>
            {activeTab === 'Skills' && (
              <View style={styles.contentItem}>
                <Text style={styles.contentText}>
                  <Text style={styles.bold}>Front-End {'\n'}</Text> HTML, CSS, JavaScript, React.js, React Native{'\n'}
                  <Text style={styles.bold}>Back-End {'\n'}</Text> Core Java, SQL{'\n'}
                  <Text style={styles.bold}>Advanced Java {'\n'}</Text> JDBC, Servlet,JSP{'\n'}
                  <Text style={styles.bold}>Frameworks {'\n'}</Text> Spring Boot, Hibernate
                </Text>
              </View>
            )}
            {activeTab === 'Experience' && (
              <View style={styles.contentItem}>
                <Text style={styles.contentText}>
                  <Text style={styles.bold}>2025-Present {'\n'}</Text>SSB Software Solutions pvt. ltd {'\n'}Role-Assosiate Software Engineer
                </Text>
              </View>
            )}
            {activeTab === 'Education' && (
              <View style={styles.contentItem}>
                <Text style={styles.contentText}>
                  <Text style={styles.bold}>2020-2024 {'\n'}</Text> B.E - ECE at Mahendra College Of Engineering {'\n'}
                  <Text style={styles.bold}>2012-2020 {'\n'}</Text>T.N.D.T.A.R.M.P.Pulamadan Chettiyar National Higher Secondary School {'\n'}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#080808',
    height:720,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'column',
  },
  image: {
    width: '70%',
    height: 250,
    borderRadius: 15,
    marginBottom: 20,
    alignSelf:'center',
    resizeMode: 'cover',
  },
  // content: {
  //   flex: 1,
  // },
  text: {
    color: '#ababab',
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 16,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  tabButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  tabText: {
    color: '#ababab',
    fontSize: 16,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#ff004f',
    fontWeight: 'bold',
    borderBottomColor: '#ff004f',
  },
  tabContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15,
  },
  contentItem: {
    marginBottom: 10,
  },
  contentText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 24,
  },
  bold: {
    fontWeight: 'bold',
    color: '#ff004f',
  },
});