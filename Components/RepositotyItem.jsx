import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

const formatThousands = (value) => {
  return value >= 1000
    ? `${(value / 1000).toFixed(1)}k`
    : String(value);
};

const RepositoryItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={{
            uri: item.ownerAvatarUrl,
          }}
        />

        <View style={styles.info}>
          <Text style={styles.title}>
            {item.fullName}
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>

          <View style={styles.language}>
            <Text style={styles.languageText}>
              {item.language}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {formatThousands(item.stargazersCount)}
          </Text>
          <Text style={styles.statLabel}>
            Stars
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {formatThousands(item.forksCount)}
          </Text>
          <Text style={styles.statLabel}>
            Forks
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {item.reviewCount}
          </Text>
          <Text style={styles.statLabel}>
            Reviews
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {item.ratingAverage}
          </Text>
          <Text style={styles.statLabel}>
            Rating
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#ffffff',
  },

  header: {
    flexDirection: 'row',
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#24292e',
  },

  description: {
    color: '#586069',
    marginTop: 4,
  },

  language: {
    alignSelf: 'flex-start',
    backgroundColor: '#0366d6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 8,
  },

  languageText: {
    color: 'white',
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },

  statItem: {
    alignItems: 'center',
  },

  statNumber: {
    fontWeight: 'bold',
    fontSize: 14,
  },

  statLabel: {
    color: '#586069',
    marginTop: 2,
  },
});

export default RepositoryItem;