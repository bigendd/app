import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

const UserDetails = ({ user, darkMode, onBack }) => {
  return (
    <View style={styles.detailsContainer}>
      <TouchableOpacity onPress={onBack}>
        <Text style={[styles.back, darkMode && styles.darkTitre]}> Retour</Text>
      </TouchableOpacity>
      <Text style={[styles.titre, darkMode && styles.darkTitre]}>{user.name}</Text>
      <Text style={[styles.detailText, darkMode && styles.darkTitre]}>{user.job}</Text>
      <View style={[styles.contact, darkMode && styles.darkContact]}>
        <Text style={[styles.contactItem, darkMode && styles.darkTitre]}>Email: {user.email}</Text>
        <Text style={[styles.contactItem, darkMode && styles.darkTitre]}>Téléphone: {user.phone}</Text>
      </View>
    </View>
  );
};

export default UserDetails;
