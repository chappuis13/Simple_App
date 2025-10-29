import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ImageSourcePropType } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackScreenProps, DestinationDetailParams } from '../navigation/AppNavigator';

const ProfilePlaceholder = require('../assets/images/profile_placeholder.jpg'); 

const BASE_COUNT = 1;

interface CommentProps {
    author: string;
    comment: string;
}

const CommentCard: React.FC<CommentProps> = ({ author, comment }) => (
    <View style={commentStyles.card}>
        <View style={commentStyles.header}>
            <Image source={ProfilePlaceholder} style={commentStyles.profileIcon} />
            <Text style={commentStyles.authorText}>By {author}</Text>
        </View>
        <Text style={commentStyles.commentText}>{comment}</Text>
    </View>
);

interface TripCardProps {
    title: string;
    imageSource: ImageSourcePropType;
    details: string;
}

const TripCard: React.FC<TripCardProps> = ({ title, imageSource, details }) => (
    <View style={tripStyles.card}>
        <Image source={imageSource} style={tripStyles.image} resizeMode="cover" />
        <View style={tripStyles.info}>
            <Text style={tripStyles.title}>{title}</Text>
            <Text style={tripStyles.details}>{details}</Text>
        </View>
    </View>
);


type TicketBookingScreenProps = RootStackScreenProps<'TicketBooking'>;

const TicketBookingScreen: React.FC<TicketBookingScreenProps> = ({ navigation, route }) => {
  
  const { title, country, imageUrl, rating, price, description, coordinates } = 
    route.params as DestinationDetailParams;

  const [count, setCount] = useState(BASE_COUNT);
  
  const totalAmount = count * price; 

  const handleCountChange = (type: 'add' | 'subtract') => {
    if (type === 'add') {
      setCount(prev => prev + 1);
    } else if (type === 'subtract' && count > 1) {
      setCount(prev => prev - 1);
    }
  };

  const [isPlusPressed, setIsPlusPressed] = useState(false); 
  const [isMinusPressed, setIsMinusPressed] = useState(false);

  const comments = [
    { author: "Rifki starboy", text: "Wow amazing yahh, best experience in my life very very worth it i like it! Very good very well" },
    { author: "Bagus Yuda", text: "Truly unforgettable experience. Highly recommend the private trip, definitely worth the price tag!" },
  ];

  const recommendations = [
    { title: `Phinisi Luxury Private Trip (${title})`, details: "Complimentary pick-up.", image: imageUrl },
    { title: `Day Trip Island Tour (${title})`, details: "Lunch included, Manta Point.", image: imageUrl }, 
  ];
  
  const getFlag = (countryName: string) => {
    switch (countryName.toLowerCase()) {
        case 'indonesia': return '🇮🇩';
        case 'italia': return '🇮🇹';
        default: return '🌎';
    }
  };

  return (
    <View style={styles.fullScreen}>
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageHeaderContainer}>
            <Image source={imageUrl} style={styles.image} /> 
            
            <LinearGradient
                colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.2)']} 
                locations={[0.5, 1]}
                style={styles.imageGradientOverlay}
            />
            
            <View style={styles.absoluteTopContainer}>
                
                <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Icon name="arrow-back" size={24} color="#FFF" style={styles.backIcon} />
                </TouchableOpacity>

                <View style={styles.weatherContainer}>
                    <Icon name="sunny" size={28} color="#FFF" style={styles.weatherIcon} />
                    <Text style={styles.weatherText}>24° C</Text>
                </View>
            </View>

            <View style={styles.absoluteBottomContainer}>
                <View style={styles.ratingContainer}>
                    <Icon name="star" size={20} color="#FFF" style={styles.ratingIcon} />
                    <Text style={styles.ratingText}>{rating.toFixed(1)}</Text> 
                </View>
                
                <Text style={styles.locationTitle}>{title}</Text> 
                <Text style={styles.descriptionText}>
                    {description}
                </Text>
            </View>
        </View>

        <View style={styles.contentLurus}> 
            
            <View style={styles.countryInfo}>
                <View style={styles.flagIconContainer}>
                    <Text style={styles.flagIcon}>{getFlag(country)}</Text>
                </View>
                <Text style={styles.countryText}>{country}</Text>
            </View>
            <Text style={styles.sectionHeaderTitle}>Discover the Beauty of {title}</Text>

            <View style={styles.commentSection}>
                {comments.map((c, index) => (
                    <CommentCard key={index} author={c.author} comment={c.text} />
                ))}
                
                <View style={styles.commentOverlay} />
                
                <TouchableOpacity style={styles.viewAllButton}>
                    <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
            </View>
            
            <Text style={styles.recommendationTitle}>Recomendation in {title.split(' ')[0]}</Text>
            
            <View style={styles.verticalRecommendationList}>
                {recommendations.map((r, index) => (
                    <TripCard 
                        key={index} 
                        title={r.title} 
                        details={r.details} 
                        imageSource={r.image} 
                    />
                ))}
            </View>
            
            <View style={styles.coordinatesContainer}>
                <Text style={styles.countryText}>Coordinates (Lat, Lng): {coordinates.lat}, {coordinates.lng}</Text>
            </View>


            <View style={styles.finalSpacer} />
        </View>
        
      </ScrollView>

      <View
        style={styles.bottomBarContainerBlurEmulation}
      >
        <View style={styles.bottomBarContent}>
            
            <View style={styles.counterGroup}>
                <TouchableOpacity 
                    style={[
                        styles.counterButton, 
                        isPlusPressed && styles.counterButtonPressed
                    ]}
                    onPressIn={() => setIsPlusPressed(true)}
                    onPressOut={() => setIsPlusPressed(false)}
                    onPress={() => handleCountChange('add')}
                >
                    <Icon name="add" size={16} color={isPlusPressed ? '#FFF' : '#000'} />
                </TouchableOpacity>
                <Text style={styles.countText}>{count}</Text>
                <TouchableOpacity 
                    style={[
                        styles.counterButton, 
                        isMinusPressed && styles.counterButtonPressed
                    ]}
                    onPressIn={() => setIsMinusPressed(true)}
                    onPressOut={() => setIsMinusPressed(false)}
                    onPress={() => handleCountChange('subtract')}
                >
                    <Icon name="remove" size={16} color={isMinusPressed ? '#FFF' : '#000'} />
                </TouchableOpacity>
            </View>

            <View style={styles.totalAmountGroup}>
                <Text style={styles.totalAmountText}>Total Amount (${price.toLocaleString('en-US')}/pax)</Text>
                <Text style={styles.priceText}>${totalAmount.toLocaleString('en-US')}</Text>
            </View>
        </View>

        <TouchableOpacity style={styles.bookNowButton}>
            <Text style={styles.bookNowText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


const commentStyles = StyleSheet.create({
    card: {
        width: '100%',
        borderRadius: 16,
        paddingVertical: 6,
        paddingHorizontal: 12,
        gap: 10,
        backgroundColor: '#F7F7F7',
        marginBottom: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    profileIcon: {
        width: 28, 
        height: 28,
        borderRadius: 14, 
        backgroundColor: '#CCC',
        borderWidth: 1.5, 
        borderColor: '#FFF', 
        overflow: 'hidden',
    },
    authorText: {
        fontFamily: 'SFProDisplay-Regular',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        color: '#000000',
    },
    commentText: {
        fontFamily: 'SFProDisplay-Regular',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        color: '#000000',
    }
});

const tripStyles = StyleSheet.create({
    card: {
        width: '100%', 
        height: 146,
        borderRadius: 24, 
        backgroundColor: '#131E2E', 
        flexDirection: 'row',
        gap: 10, 
        padding: 8, 
        marginBottom: 10, 
    },
    image: {
        width: 148, 
        height: 130,
        borderRadius: 16,
    },
    info: {
        flex: 1,
        justifyContent: 'center',
        paddingRight: 10,
    },
    title: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    details: {
        fontFamily: 'PlusJakartaSans-Regular',
        fontSize: 12,
        fontWeight: '400',
        color: '#CCCCCC',
        marginTop: 4,
    }
});

const styles = StyleSheet.create({
    fullScreen: {
        flex: 1,
        backgroundColor: '#F3F2E7',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 137,
    },
    
    imageHeaderContainer: {
        width: '100%',
        height: 445,
        justifyContent: 'space-between',
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    imageGradientOverlay: {
        ...StyleSheet.absoluteFillObject,
    },
    
    absoluteTopContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 45,
        zIndex: 10,
        position: 'absolute',
        top: 0,
        width: '100%',
    },
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.21)',
        padding: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
    },
    backIcon: {
        width: 24,
        height: 24,
    },
    weatherContainer: {
        width: 126,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        justifyContent: 'space-around',
    },
    weatherIcon: {
        width: 28,
        height: 28,
        marginRight: 5,
        color: '#FFF',
    },
    weatherText: {
        fontFamily: 'PlusJakartaSans-Bold',
        fontSize: 24,
        fontWeight: '700',
        lineHeight: 20,
        color: '#FFFFFF',
    },
    
    absoluteBottomContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
        position: 'absolute',
        bottom: 0,
        width: '100%',
    },
    ratingContainer: {
        width: 67,
        height: 28,
        borderRadius: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        paddingVertical: 4, 
        paddingHorizontal: 6,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        marginBottom: 10,
    },
    ratingIcon: {
        width: 20,
        height: 25,
        color: '#FFFFFF',
    },
    ratingText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 20,
        color: '#FFFFFF',
    },
    locationTitle: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 36,
        fontWeight: '600',
        lineHeight: 36,
        color: '#FFFFFF',
        marginBottom: 10,
    },
    descriptionText: {
        fontFamily: 'SFProDisplay-Regular',
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 24,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    
    contentLurus: { 
        marginTop: -40,
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingTop: 24,
        minHeight: 500,
    },
    countryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    flagIconContainer: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#131E2E',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    flagIcon: {
        fontSize: 12,
        lineHeight: 14,
    },
    countryText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 12,
        fontWeight: '600',
        lineHeight: 20,
        color: 'rgba(0, 0, 0, 0.6)',
    },
    sectionHeaderTitle: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 20,
        color: '#000000',
        marginBottom: 20,
    },
    commentSection: {
        position: 'relative',
        marginBottom: 30,
    },
    commentOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 50,
        backgroundColor: 'white',
        opacity: 0.8,
        zIndex: 5,
    },
    viewAllButton: {
        position: 'absolute',
        alignSelf: 'center',
        top: 130,
        width: 91,
        height: 32,
        borderRadius: 18.5,
        paddingVertical: 6,
        paddingHorizontal: 19,
        backgroundColor: '#EAE9D2',
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 6,
    },
    viewAllText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 20,
        color: '#43433D',
    },
    recommendationTitle: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 20,
        color: '#000000',
        marginBottom: 12,
    },
    verticalRecommendationList: {
        marginBottom: 20,
    },
    finalSpacer: {
        height: 50,
    },
    coordinatesContainer: {
        marginBottom: 20,
    },
    
    bottomBarContainerBlurEmulation: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 137,
        backgroundColor: 'rgba(19, 30, 46, 0.9)', 
        paddingTop: 20,
        paddingHorizontal: 24,
        zIndex: 100,
        flexDirection: 'column', 
        justifyContent: 'space-between',
        paddingBottom: 20,
    },


    bottomBarContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
    },
    counterGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 10,
    },
    counterButton: {
        width: 24,
        height: 24,
        borderRadius: 12, 
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    counterButtonPressed: {
        backgroundColor: '#FF7043',
        borderColor: 'transparent',
    },
    countText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 24,
        fontWeight: '600',
        lineHeight: 24,
        color: '#FFFFFF',
    },
    totalAmountGroup: {
        alignItems: 'flex-end',
        marginRight: 20,
    },
    totalAmountText: {
        fontFamily: 'PlusJakartaSans-Regular',
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 25,
        color: '#FFFFFF',
    },
    priceText: {
        fontFamily: 'PlusJakartaSans-Bold',
        fontSize: 24,
        fontWeight: '700',
        lineHeight: 25,
        color: '#FFFFFF',
    },
    bookNowButton: {
        width: '100%', 
        height: 44,
        borderRadius: 27,
        backgroundColor: '#FF7043',
        paddingVertical: 12,
        paddingHorizontal: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bookNowText: {
        fontFamily: 'PlusJakartaSans-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    }
});

export default TicketBookingScreen;