import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackScreenProps } from '../navigation/AppNavigator';

const HomeBackground = require('../assets/images/home_background.jpg'); 

type HomeScreenProps = RootStackScreenProps<'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.fullScreen}>
      
      <ImageBackground source={HomeBackground} style={styles.background}>
        
        <LinearGradient
          colors={['rgba(0, 0, 0, 0)', '#000000']}
          locations={[0.2076, 1]}
          style={styles.gradientOverlay}
        />
        
        <View style={styles.contentContainer}>
          
          <Text style={styles.title}>Your Next Adventure</Text> 
          <Text style={styles.title}>Starts Here</Text>
          
          <Text style={styles.description}>
              Life’s too short to stay in one place. Find your next favorite city, beach, or mountain and let's get moving!
          </Text>

          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigation.navigate('Dashboard', { screen: 'HomeDashboard' })}
          >
            <Text style={styles.buttonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
        
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#F3F2E7',
  },
  
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  
  contentContainer: {
    position: 'absolute', 
    bottom: 0,
    width: '100%',
    paddingHorizontal: 30,
    paddingBottom: 80, 
    zIndex: 1,
  },
  
  title: { 
    fontFamily: 'PlusJakartaSans-SemiBold', 
    fontSize: 36,
    fontWeight: '600', 
    lineHeight: 36, 
    letterSpacing: 0,
    color: 'white',
  },

  description: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20, 
    letterSpacing: 0,
    color: '#c7c7c7ff',
    marginTop: 15,
    marginBottom: 30,
  },
  
  button: {
    width: 183, 
    height: 44,
    borderRadius: 36,
    backgroundColor: '#00B8B0', 
    
    paddingVertical: 8,
    paddingHorizontal: 24,
    
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;