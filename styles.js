
import {  StyleSheet} from 'react-native';


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  darkSafeArea: {
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  titre: {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 30,
    paddingBottom: 20,
    color: '#000',
  },
  darkTitre: {
    color: '#ffffff',
  },
  detailsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  detailText: {
    fontSize: 18,
    marginBottom: 10,
    color: '#000',
  },
  back: {
    fontSize: 16,
    marginBottom: 20,
    color: '#007AFF',
  },
  contact: { 
    borderTopWidth: 1,
    borderTopColor: '#494949ff',
    paddingTop: 12 
  },
  contactItem: { 
            fontSize: 18,
             color: '#101010ff',
              marginBottom: 4,
               textAlign: "center" 
            },
});

export default styles;