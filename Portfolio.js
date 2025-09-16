import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
  Linking,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isGridView, setIsGridView] = useState(true);
  const searchAnim = useRef(new Animated.Value(0)).current;

  const categories = ['All', 'UI/UX', 'Web', 'Mobile', 'Backend'];

  const projects = [
    {
      title: 'Instagram UI',
      description: 'Instagram Homepage Clone',
      image: require('./asset/work-1.png'),
      category: 'UI/UX',
      technologies: ['React Native', 'CSS'],
    },
    {
      title: 'Music Player',
      description: 'Like Spotify – Play songs easily',
      image: require('./asset/work-2.png'),
      category: 'Mobile',
      technologies: ['React Native', 'Audio API'],
    },
    {
      title: 'Zomato UI',
      description: 'Online Food Delivery Homepage',
      image: require('./asset/food1.jpeg'),
      category: 'UI/UX',
      technologies: ['React Native', 'Maps API'],
    },
    {
      title: 'Hospital Management System',
      description:
        '➤ Streamlines patient care with faster processes and real-time report access\n' +
        '➤ Securely stores and analyzes patient history for better treatment decisions\n' +
        '➤ Enables easy appointment scheduling and tracking with doctor availability\n' +
        '➤ Automates administration, improving overall efficiency in healthcare delivery',
      image: require('./asset/HME.png'),
      category: 'Backend',
      technologies: ['Node.js', 'MongoDB', 'Express'],
    },
  ];

  const toggleSearch = () => {
    Animated.spring(searchAnim, {
      toValue: searchAnim._value === 0 ? 1 : 0,
      useNativeDriver: false,
    }).start();
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const searchWidth = searchAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Work</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={toggleSearch} style={styles.iconButton}>
            <Icon name="search" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsGridView(!isGridView)}
            style={styles.iconButton}
          >
            <Icon name={isGridView ? 'list' : 'th'} size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
      <Animated.View style={[styles.searchContainer, { width: searchWidth }]}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search projects..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </Animated.View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
      >
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View
        style={[styles.projectsContainer, isGridView && styles.gridContainer]}
      >
        {filteredProjects.map((item, index) => (
          <View
            key={index}
            style={[styles.cardWrapper, isGridView && styles.gridCard]}
          >
            <WorkCard
              project={item}
              isActive={activeIndex === index}
              onPress={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function WorkCard({ project, isActive, onPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  // Animate on isActive change
  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: isActive ? 1.05 : 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: isActive ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isActive]);

  const animatedHeight = overlayAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 280],
  });

  const animatedOpacity = overlayAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const animatedPadding = overlayAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={styles.card}>
        <Animated.Image
          source={project.image}
          style={[styles.image, { transform: [{ scale: scaleAnim }] }]}
        />
        <Animated.View
          style={[
            styles.overlay,
            {
              height: animatedHeight,
              opacity: animatedOpacity,
              padding: animatedPadding,
            },
          ]}
        >
          <Text style={styles.projectTitle}>{project.title}</Text>
          <Text style={styles.projectDesc}>{project.description}</Text>
          <TouchableWithoutFeedback onPress={() => Linking.openURL('#')}>
            <View style={styles.viewButton}>
              <Icon name="external-link-square-alt" size={20} color="#ff004f" />
            </View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#080808',
    flex: 1,
  },
  cardWrapper: {
    marginBottom: 30,
  },
  gridCard: {
    width: '48%',
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerButtons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
  },
  searchContainer: {
    marginBottom: 20,
    overflow: 'hidden',
  },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: 10,
    color: '#fff',
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  categoryButtonActive: {
    backgroundColor: '#ff004f',
  },
  categoryText: {
    color: '#fff',
    fontSize: 14,
  },
  categoryTextActive: {
    fontWeight: 'bold',
  },
  projectsContainer: {
    flex: 1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    marginBottom: 30,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 280,
    borderRadius: 10,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    backgroundColor: 'rgba(198, 32, 87, 0.99)',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
  },
  projectTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  projectDesc: {
    color: '#ccc',
    textAlign: 'center',
  },
  viewButton: {
    marginTop: 20,
    backgroundColor: '#fff',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
