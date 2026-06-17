import { View, Text, StyleSheet, FlatList, Image, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';

// Mock video data - in a real app, this would come from an API or local storage
const mockVideos = [
  {
    id: '1',
    title: 'Beginner Pull-up Form',
    description: 'Learn proper pull-up technique for beginners',
    thumbnail: require('../assets/thumbnail1.png'), // We'll use placeholder
    duration: 180, // seconds
    category: 'Form',
    level: 'Beginner',
  },
  {
    id: '2',
    title: 'Weighted Pull-up Progression',
    description: 'How to safely add weight to your pull-ups',
    thumbnail: require('../assets/thumbnail2.png'),
    duration: 240,
    category: 'Strength',
    level: 'Intermediate',
  },
  {
    id: '3',
    title: 'Assisted Pull-up Techniques',
    description: 'Using bands and machines to build strength',
    thumbnail: require('../assets/thumbnail3.png'),
    duration: 150,
    category: 'Assisted',
    level: 'Beginner',
  },
  {
    id: '4',
    title: 'Muscle-Up Tutorial',
    description: 'Transition from pull-up to dip',
    thumbnail: require('../assets/thumbnail4.png'),
    duration: 300,
    category: 'Advanced',
    level: 'Advanced',
  },
];

export default function VideosScreen() {
  const [videos, setVideos] = useState(mockVideos);
  const [isLoading, setIsLoading] = useState(false);

  // In a real app, you might fetch videos from an API
  useEffect(() => {
    // Simulate loading
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Exercise Videos</Text>
        <Text style={styles.headerSubtitle}>
          Learn proper form and progression techniques
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff0066" />
          <Text style={styles.loadingText}>Loading videos...</Text>
        </View>
      ) : (
        <FlatList
          data={videos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.videoCard}>
              {/* In a real app, we'd use the actual thumbnail URI */}
              <View style={styles.thumbnailContainer}>
                {/* Placeholder for thumbnail */}
                <View style={styles.thumbnailPlaceholder}>
                  <Text style={styles.thumbnailText}>{item.category}</Text>
                </View>
              </View>
              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle}>{item.title}</Text>
                <Text style={styles.videoDescription}>{item.description}</Text>
                <View style={styles.videoMeta}>
                  <Text style={styles.metaText}>
                    {item.level} • {formatDuration(item.duration)}
                  </Text>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.videosList}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 24,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
  },
  videosList: {
    padding: 16,
  },
  videoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  thumbnailContainer: {
    height: 180,
    backgroundColor: '#e9ecef',
  },
  thumbnailPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#dee2e6',
  },
  thumbnailText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  videoDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  videoMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 14,
    color: '#666',
  },
});
