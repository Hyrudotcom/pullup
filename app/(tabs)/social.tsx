import { View, Text, StyleSheet, FlatList, Button, ActivityIndicator, Image } from 'react-native';
import { useState, useEffect } from 'react';

// Mock posts data
const mockPosts = [
  {
    id: '1',
    author: 'FitPuller',
    avatar: require('../assets/avatar1.png'), // placeholder
    content: 'Just hit my first weighted pullup with 5kg! Feeling strong!',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 3,
    likedByCurrentUser: false,
    type: 'achievement',
  },
  {
    id: '2',
    author: 'PullupPro',
    avatar: require('../assets/avatar2.png'),
    content: 'Tip: Focus on scapular engagement at the bottom of each rep for better back activation.',
    timestamp: '5 hours ago',
    likes: 12,
    comments: 0,
    likedByCurrentUser: true,
    type: 'tip',
  },
  {
    id: '3',
    author: 'StrengthSeeker',
    avatar: require('../assets/avatar3.png'),
    content: 'Anyone else struggling with the transition from 10 to 12 reps? Any advice?',
    timestamp: '1 day ago',
    likes: 8,
    comments: 5,
    likedByCurrentUser: false,
    type: 'question',
  },
];

export default function SocialScreen() {
  const [posts, setPosts] = useState(mockPosts);
  const [isLoading, setIsLoading] = useState(false);
  const [showingPostModal, setShowingPostModal] = useState(false);
  const [postContent, setPostContent] = useState('');

  useEffect(() => {
    // Simulate loading
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  const addPost = () => {
    if (postContent.trim() === '') {
      alert('Please enter some content');
      return;
    }
    // In a real app, you would send this to a backend
    const newPost = {
      id: Date.now().toString(),
      author: 'You',
      avatar: require('../assets/avatar4.png'),
      content: postContent,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      likedByCurrentUser: false,
      type: 'progressUpdate',
    };
    setPosts([newPost, ...posts]);
    setPostContent('');
    setShowingPostModal(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>
        <Text style={styles.headerSubtitle}>
          Share your progress and learn from others
        </Text>
      </View>

      {/* Add Post Button */}
      <View style={styles.buttonContainer}>
        <Button title="Share Your Progress" onPress={() => setShowingPostModal(true)} color="#ff0066" />
      </View>

      {/* Posts List */}
      <View style={styles.listContainer}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ff0066" />
          </View>
        ) : (
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.postCard}>
                <View style={styles.postHeader}>
                  {/* Avatar placeholder */}
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>{item.author.charAt(0)}</Text>
                  </View>
                  <View style={styles.postAuthorInfo}>
                    <Text style={styles.postAuthorName}>{item.author}</Text>
                    <Text style={styles.postTime}>{item.timestamp}</Text>
                  </View>
                </View>
                <View style={styles.postContent}>
                  <Text style={styles.postText}>{item.content}</Text>
                </View>
                <View style={styles.postFooter}>
                  <View style={styles.postActions}>
                    <Text style={styles.actionText}>
                      👍 {item.likes}
                    </Text>
                    <Text style={styles.actionText}>
                      💬 {item.comments}
                    </Text>
                  </View>
                  <View style={styles.postTypeBadge}>
                    <Text style={styles.typeText}>
                      {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                    </Text>
                  </View>
                </View>
              </View>
            )}
            contentContainerStyle={styles.postsList}
          />
        )}
      </View>

      {/* Post Modal */}
      <View style={styles.modalBackground}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Share Your Progress</Text>
          <Text style={styles.modalSubtitle}>
            What's happening with your pullup journey?
          </Text>
          <TextInput
            style={styles.modalInput}
            placeholder="Share your achievement, ask a question, or give a tip..."
            value={postContent}
            onChangeText={setPostContent}
            multiline
            minHeight={80}
          />
          <View style={styles.modalButtons}>
            <Button title="Cancel" onPress={() => setShowingPostModal(false)} color="#6b6b6b" />
            <Button title="Post" onPress={addPost} color="#ff0066" />
          </View>
        </View>
      </View>
    </View>
  );
}

// We need to import TextInput
import { TextInput } from 'react-native';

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
  buttonContainer: {
    padding: 16,
  },
  listContainer: {
    flex: 1,
  },
  postsList: {
    padding: 16,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    backgroundColor: '#ff0066',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  postAuthorInfo: {
    flex: 1,
  },
  postAuthorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  postTime: {
    fontSize: 12,
    color: '#999',
  },
  postContent: {
    padding: 16,
  },
  postText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  postFooter: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  postActions: {
    flexDirection: 'row',
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    marginRight: 16,
  },
  postTypeBadge: {
    backgroundColor: '#e9ecef',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  modalBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
