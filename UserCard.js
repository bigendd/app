// UserCard.js
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'; 

const screenWidth = Dimensions.get('window').width;

const UserCard = ({ user, darkMode, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.card, darkMode && styles.darkCard]}>
        <View style={styles.header}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={[styles.name, darkMode && styles.darkText]}>{user.name}</Text>
            <Text style={[styles.job, darkMode && styles.darkText]}>{user.job}</Text>
            <Text style={styles.rating}>★★★★★</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
          label: { fontWeight: 'bold', color: '#000' },
          card: {
            backgroundColor: '#fff',
            padding: 20,
            marginVertical: 8,
            marginHorizontal: 16,
            borderRadius: 10,
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 4,
            width: screenWidth * 0.9, 
          },
          darkCard: { backgroundColor: '#1e1e1e' },
        header: {
          flexDirection: "row",      
          alignItems: "center",
          justifyContent: "space-evenly", 
          marginBottom: 16,
        },  
          avatar: { 
                width: 80, 
                height: 80, 
                borderRadius: 40, 
                marginRight: 16 
            },
          name: { 
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 4,
            color: '#000' 
            },
          job: { 
            fontSize: 14,
            marginBottom: 4,
            color: '#666' 
            },
          darkText: { 
            color: '#fff' 
        },
          rating: { 
            fontSize: 16, 
            color: '#f1c40f' 
        },
          contact: { 
            borderTopWidth: 1,
             borderTopColor: '#eee',
              paddingTop: 12 
            },
          contactItem: { 
            fontSize: 14,
             color: '#666',
              marginBottom: 4,
               textAlign: "center" 
            },
        });
        
export default UserCard;
