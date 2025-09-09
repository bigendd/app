import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import UserCard from './UserCard';
import styles from './styles';

const UserList = ({ users, darkMode, onSelectUser }) => {
  return (
    <ScrollView>
      <Text style={[styles.titre, darkMode && styles.darkTitre]}>Bienvenue sur mon app</Text>
      <View style={styles.container}>
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            darkMode={darkMode}
            onPress={() => onSelectUser(user)}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default UserList;
