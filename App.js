import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, View, Button, Text, TouchableOpacity } from 'react-native';
import UserCard from './UserCard';
import users from "./users";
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
        <ScrollView>
          <Text style={[styles.titre, darkMode && styles.darkTitre]}>
            Bienvenue sur mon app
          </Text>
          <View style={styles.container}>
            {users.map(user => (
              <UserCard
                key={user.id}
                user={user}
                darkMode={darkMode}
                onPress={() => setSelectedUser(user)}
              />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.detailsContainer}>
          <TouchableOpacity onPress={() => setSelectedUser(null)}>
            <Text style={[styles.back, darkMode && styles.darkTitre]}> Retour</Text>
          </TouchableOpacity>
          <Text style={[styles.titre, darkMode && styles.darkTitre]}>{selectedUser.name}</Text>
          <Text style={[styles.detailText, darkMode && styles.darkTitre]}>{selectedUser.job}</Text>
          <View style = {[styles.contact, darkMode && styles.darkContact]}>
            <Text style={[styles.contactItem, darkMode && styles.darkTitre]}>Email: {selectedUser.email}</Text>
          <Text style={[styles.contactItem, darkMode && styles.darkTitre]}>Téléphone: {selectedUser.phone}</Text>
          </View>
          
        </View>
      )}

      <StatusBar style={darkMode ? "light" : "dark"} />
    </SafeAreaView>
  );
}


