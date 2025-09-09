import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Button } from 'react-native';
import UserList from './UserList';
import UserDetails from './UserDetails';
import users from './users';
import styles from './styles';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <SafeAreaView style={[styles.safeArea, darkMode && styles.darkSafeArea]}>
      <Button
        title={darkMode ? "🌞" : "🌙 "}
        onPress={() => setDarkMode(!darkMode)}
      />

      {!selectedUser ? (
        <UserList users={users} darkMode={darkMode} onSelectUser={setSelectedUser} />
      ) : (
        <UserDetails user={selectedUser} darkMode={darkMode} onBack={() => setSelectedUser(null)} />
      )}

      <StatusBar style={darkMode ? "light" : "dark"} />
    </SafeAreaView>
  );
}
