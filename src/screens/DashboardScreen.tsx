import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { DashboardTabScreenProps, DashboardTabParamList, DestinationDetailParams } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');

const MountainImage = require('../assets/images/mountain.jpg');
const LabuanBajoImage = require('../assets/images/labuan_bajo_1.jpg');
const Venesia = require('../assets/images/venesia.jpg');
const RajaAmpat = require('../assets/images/raja_ampat.jpg');

export interface DestinationType {
  id: number;
  location: string;
  name: string;
  price: number;
  rating: number;
  image: ImageSourcePropType;
  description: string;
  coordinates: { lat: number; lng: number };
}

interface DestinationCardProps {
  data: DestinationType;
  onPress: (data: DestinationType) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ data, onPress }) => (
  <TouchableOpacity
    style={cardStyles.container}
    onPress={() => onPress(data)}
  >
    <Image source={data.image} style={cardStyles.image} resizeMode="cover" />

    <TouchableOpacity style={cardStyles.favoriteButton}>
      <FeatherIcon name="heart" size={18} color="#FFF" />
    </TouchableOpacity>

    <View style={cardStyles.bottomOverlay}>
      <View style={cardStyles.infoRow}>

        <View style={cardStyles.locationContainer}>
          <Icon name="location-sharp" size={14} color="#FFFFFF" style={cardStyles.locationIcon} />
          <Text style={cardStyles.locationText}>{data.location}</Text>
        </View>

        <View style={cardStyles.ratingContainer}>
          <Icon name="star" size={14} color="#FFFFFF" style={cardStyles.ratingIcon} />
          <View style={cardStyles.ratingTextContainer}>
            <Text style={cardStyles.ratingText}>{data.rating.toFixed(1)}</Text>
          </View>
        </View>

      </View>

      <View style={cardStyles.namePriceRow}>
        <Text style={cardStyles.nameText}>{data.name}</Text>
        <Text style={cardStyles.priceText}>${data.price.toLocaleString('en-US')}/pax</Text>
      </View>
    </View>
  </TouchableOpacity>
);

type DashboardScreenProps = DashboardTabScreenProps<keyof DashboardTabParamList>;

const DashboardScreen: React.FC<DashboardScreenProps> = ({ navigation }) => {
  const rootNavigation = navigation.getParent<any>();

  const handleDestinationPress = (data: DestinationType) => {
    const params: DestinationDetailParams = {
        id: data.id,
        title: data.name,
        country: data.location,
        imageUrl: data.image,
        rating: data.rating,
        price: data.price,
        description: data.description,
        coordinates: data.coordinates,
    };
    rootNavigation?.navigate('TicketBooking', params);
  };

  const destinations: DestinationType[] = [
    {
        id: 1,
        location: "Indonesia",
        name: "Labuan Bajo",
        price: 4000,
        rating: 5.0,
        image: LabuanBajoImage,
        description: "From crystal-clear waters to breathtaking sunsets, Labuan Bajo is calling! Explore hidden islands, swim with manta rays, and create memories that last a lifetime.",
        coordinates: { lat: -8.57, lng: 119.88 }
    },
    {
        id: 2,
        location: "Indonesia",
        name: "Gunung Bromo",
        price: 5400,
        rating: 4.8,
        image: MountainImage,
        description: "Witness the majestic sunrise over the Bromo caldera, an unforgettable landscape of volcanic peaks.",
        coordinates: { lat: -7.94, lng: 112.95 }
    },
    {
        id: 3,
        location: "Italia",
        name: "Venesia",
        price: 6200,
        rating: 4.9,
        image: Venesia,
        description: "Experience the romance of Venice, gliding through historic canals and exploring architectural masterpieces.",
        coordinates: { lat: 45.44, lng: 12.33 }
    },
    {
        id: 4,
        location: "Indonesia",
        name: "Raja Ampat",
        price: 8100,
        rating: 5.0,
        image: RajaAmpat,
        description: "Dive into the world's richest marine biodiversity. Raja Ampat offers stunning underwater and above-water scenery.",
        coordinates: { lat: -0.57, lng: 130.68 }
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.greetingText}>Hi, </Text>
            <Text style={styles.userNameText}>Rigi</Text>
          </View>
          <TouchableOpacity style={styles.notificationIconContainer}>
            <FeatherIcon name="heart" size={20} color="#000000" />
          </TouchableOpacity>
        </View>

        <View style={styles.planContainer}>
          <View>
            <Text style={styles.planText}>Plan Your</Text>
            <Text style={styles.planText}>Summer</Text>
          </View>
          <TouchableOpacity style={styles.planButton}>
            <Icon name="arrow-forward" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#888" style={styles.searchIconStyle} />
            <Text style={styles.searchText}>Cari Destinasi</Text>
          </View>
          <TouchableOpacity style={styles.sortButton}>
            <FeatherIcon name="menu" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Destination</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.verticalCardList}>
            {destinations.map((item) => (
                <DestinationCard
                    key={item.id}
                    data={item}
                    onPress={handleDestinationPress}
                />
            ))}
            <View style={styles.listSpacer} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const cardStyles = StyleSheet.create({
    container: {
        width: '100%',
        height: 225,
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    favoriteButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        zIndex: 10,
    },
    bottomOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        padding: 12,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    locationIcon: {
        width: 14,
        height: 14,
    },
    locationText: {
        fontFamily: 'PlusJakartaSans-Regular',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        color: '#FFFFFF',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
    },
    ratingIcon: {
        color: '#FFFFFF',
    },
    ratingTextContainer: {},
    ratingText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 14,
        color: '#FFFFFF',
    },
    namePriceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nameText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    priceText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    }
});


const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: '#FFF',
    },
    container: {
      flex: 1,
      paddingHorizontal: 20,
    },
    verticalCardList: {
        marginBottom: 20,
    },
    listSpacer: {
        height: 50,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 10,
      marginBottom: 20,
    },
    headerTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    greetingText: {
      fontFamily: 'PlusJakartaSans-Light',
      fontSize: 20,
      fontWeight: '300',
      lineHeight: 20,
      color: '#000000',
    },
    userNameText: {
      fontFamily: 'PlusJakartaSans-SemiBold',
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 20,
      color: '#000000',
    },
    notificationIconContainer: {
      width: 36,
      height: 36,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
    },
    planContainer: {
      width: '100%',
      height: 141,
      backgroundColor: '#FF7043',
      borderRadius: 24,
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 25,
    },
    planText: {
      fontFamily: 'PlusJakartaSans-SemiBold',
      fontSize: 40,
      fontWeight: '600',
      lineHeight: 36,
      color: '#F3F2E7',
    },
    planButtonContainer: {
      width: 48,
      height: 109,
      justifyContent: 'center',
      alignItems: 'center',
    },
    planButton: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      paddingVertical: 8,
      paddingHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    searchRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 25,
    },
    searchBar: {
      width: width - 40 - 54 - 10,
      height: 54,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#EAE8D3',
      borderRadius: 30,
      paddingVertical: 15,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: 'rgba(0, 0, 0, 0.05)',
    },
    searchIconStyle: {
        marginRight: 10,
    },
    searchText: {
      color: '#888',
      fontSize: 16,
    },
    sortButton: {
      width: 54,
      height: 54,
      borderRadius: 27,
      backgroundColor: '#131E2E',
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 10,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
    },
    sectionTitle: {
      fontFamily: 'PlusJakartaSans-SemiBold',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 36,
      color: '#000000',
    },
    viewAllText: {
      fontFamily: 'PlusJakartaSans-Regular',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 36,
      color: 'rgba(0, 0, 0, 0.6)',
    },
});

export default DashboardScreen;