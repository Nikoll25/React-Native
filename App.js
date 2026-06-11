import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import RepositoryList from './Components/RepositoryList';
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <RepositoryList />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e4e8', // Fondo general gris para contrastar las tarjetas blancas
  },
});