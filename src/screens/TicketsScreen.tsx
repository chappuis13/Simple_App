import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

import { DashboardTabScreenProps, DashboardTabParamList } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');

interface TicketData {
  id: number;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  departureTime: string;
  arrivalTime: string;
  departureDate: string;
  arrivalDate: string;
  price: number;
}

interface TicketCardProps {
  data: TicketData;
}

const TicketCard: React.FC<TicketCardProps> = ({ data }) => {
  const cardColor = '#FFFFFF';

  return (
    <View style={[styles.cardContainer, { backgroundColor: cardColor }]}>
      
      <View style={[styles.cardLeftColumn, { backgroundColor: cardColor }]}>
        <View style={styles.cardVerticalTextWrapper}>
          <Text style={styles.cardVerticalText}>AIRLINES</Text>
        </View>
        <Icon name="airplane-sharp" size={24} color="#131E2E" style={styles.cardAirplaneIcon} />
      </View>

      <View style={styles.cardMainContent}>
        <View style={styles.cardAirportRow}>
          <Text style={styles.cardCodeText}>{data.originCode}</Text>
          <View style={styles.cardDashLine} />
          <Icon name="airplane-outline" size={20} color="#131E2E" />
          <View style={styles.cardDashLine} />
          <Text style={styles.cardCodeText}>{data.destinationCode}</Text>
        </View>
        <View style={styles.cardCityRow}>
          <Text style={styles.cardCityText}>{data.originCity}</Text>
          <Text style={styles.cardCityText}>{data.destinationCity}</Text>
        </View>

        <View style={styles.cardTimeRow}>
          <View>
            <Text style={styles.cardTimeText}>{data.departureTime}</Text>
            <Text style={styles.cardDateText}>{data.departureDate}</Text>
          </View>
          <View style={styles.cardAlignRight}>
            <Text style={styles.cardTimeText}>{data.arrivalTime}</Text>
            <Text style={styles.cardDateText}>{data.arrivalDate}</Text>
          </View>
        </View>
        
        <Text style={styles.cardPriceText}>${data.price.toLocaleString('en-US')}</Text>
      </View>

      <View style={styles.cardNotchTop} />
      <View style={styles.cardNotchBottom} />
    </View>
  );
};


type TicketsScreenProps = DashboardTabScreenProps<keyof DashboardTabParamList>;

const TicketsScreen: React.FC<TicketsScreenProps> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('Aircraft');
  
  const flightData: TicketData[] = [
    {
      id: 1,
      originCode: 'NL',
      originCity: 'Rotterdam',
      destinationCode: 'IDN',
      destinationCity: 'Labuan Bajo',
      departureTime: '5:30pm',
      arrivalTime: '3:30am',
      departureDate: 'Mon, 23 Jun',
      arrivalDate: 'Tue, 24 Jun',
      price: 1700,
    },
    {
      id: 2,
      originCode: 'NL',
      originCity: 'Rotterdam',
      destinationCode: 'IDN',
      destinationCity: 'Labuan Bajo',
      departureTime: '5:30pm',
      arrivalTime: '3:30am',
      departureDate: 'Mon, 23 Jun',
      arrivalDate: 'Tue, 24 Jun',
      price: 1700,
    },
    {
      id: 3,
      originCode: 'NL',
      originCity: 'Rotterdam',
      destinationCode: 'IDN',
      destinationCity: 'Labuan Bajo',
      departureTime: '8:00am',
      arrivalTime: '6:00pm',
      departureDate: 'Tue, 24 Jun',
      arrivalDate: 'Wed, 25 Jun',
      price: 1950,
    },
    {
      id: 4,
      originCode: 'NL',
      originCity: 'Rotterdam',
      destinationCode: 'IDN',
      destinationCity: 'Labuan Bajo',
      departureTime: '10:00am',
      arrivalTime: '8:00pm',
      departureDate: 'Wed, 25 Jun',
      arrivalDate: 'Thu, 26 Jun',
      price: 1550,
    },
  ];

  const days = [
    { label: 'S', date: '22', isSelected: false },
    { label: 'M', date: '23', isSelected: true },
    { label: 'T', date: '24', isSelected: false },
    { label: 'W', date: '25', isSelected: false },
    { label: 'T', date: '26', isSelected: false },
    { label: 'F', date: '27', isSelected: false },
    { label: 'S', date: '28', isSelected: false },
  ];
  
  const categories = ['Hotel', 'Aircraft', 'Villa', 'Attraction'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={30} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tickets</Text>
        <TouchableOpacity>
          <Icon name="ellipsis-vertical" size={30} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        
        <View style={styles.locationContainer}>
          <Text style={styles.locationLabel}>Current locations</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationText}>Netherlands</Text>
            <Icon name="chevron-down" size={20} color="#000" style={styles.chevronIcon} />
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {categories.map((category, index) => (
            <TouchableOpacity 
              key={index} 
              onPress={() => setSelectedCategory(category)} 
              style={[
                styles.categoryButton, 
                category === selectedCategory ? styles.categoryActive : styles.categoryInactive
              ]}
            >
              <Text style={category === selectedCategory ? styles.categoryTextActive : styles.categoryText}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.dateSelectorContainer}>
          <View style={styles.dateTitleRow}>
            <Text style={styles.dateMonthText}>June, 2025</Text>
            <Icon name="chevron-down" size={16} color="#000" style={styles.monthChevron} />
          </View>

          <View style={styles.daysRow}>
            {days.map((day, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.dayCircle, 
                  day.isSelected ? styles.dayActive : styles.dayInactive
                ]}
              >
                <Text style={styles.dayLabel}>{day.label}</Text>
                <Text style={[styles.dayDate, day.isSelected && styles.dayDateActive]}>{day.date}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={styles.ticketsFoundText}>{flightData.length} Tickets Found</Text>

        <View style={styles.ticketList}>
          {flightData.map((ticket) => (
            <TicketCard key={ticket.id} data={ticket} />
          ))}
        </View>
        
        <View style={styles.spacer} />
        
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  cardAlignRight: {
    alignItems: 'flex-end',
  },
  cardContainer: {
    flexDirection: 'row',
    height: 180, 
    width: width - 40, 
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 0,
  },
  cardLeftColumn: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  cardVerticalTextWrapper: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }, { translateY: -12 }],
    width: 60, 
  },
  cardVerticalText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 10,
    color: '#131E2E',
    textAlign: 'center',
  },
  cardAirplaneIcon: {
    position: 'absolute',
    bottom: 15,
    left: 8,
  },
  cardMainContent: {
    flex: 1,
    padding: 15,
    paddingLeft: 30,
    justifyContent: 'space-between',
  },
  cardAirportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingRight: 10,
    marginTop: 5,
  },
  cardCodeText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 28,
    fontWeight: '600',
    color: '#131E2E',
  },
  cardDashLine: {
    flex: 1,
    height: 1,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(19, 30, 46, 0.4)',
    marginHorizontal: 8,
    marginBottom: 5,
  },
  cardCityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingRight: 10,
    marginTop: 2,
    marginBottom: 10,
  },
  cardCityText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: 'rgba(19, 30, 46, 0.7)',
  },
  cardTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  cardTimeText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 18,
    fontWeight: '600',
    color: '#131E2E',
  },
  cardDateText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: 'rgba(19, 30, 46, 0.7)',
  },
  cardPriceText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 18,
    fontWeight: '600',
    color: '#131E2E',
    marginTop: 5,
  },
  cardNotchTop: {
    position: 'absolute',
    top: -15,
    left: 28,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F3F2E7', 
    transform: [{ scaleX: 1.5 }], 
    zIndex: 2,
  },
  cardNotchBottom: {
    position: 'absolute',
    bottom: -15,
    left: 28,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F3F2E7', 
    transform: [{ scaleX: 1.5 }],
    zIndex: 2,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F2E7',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#F3F2E7',
  },
  headerTitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  locationContainer: {
    marginTop: 15,
    marginBottom: 20,
  },
  locationLabel: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.6)',
    marginBottom: 5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevronIcon: {
    marginLeft: 5,
  },
  locationText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
  },
  categoryScroll: {
    paddingBottom: 20,
    flexDirection: 'row',
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 90,
  },
  categoryInactive: {
    backgroundColor: '#EAE8D3',
  },
  categoryActive: {
    backgroundColor: '#FF7043',
  },
  categoryText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  categoryTextActive: { 
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF', 
  },
  dateSelectorContainer: {
    marginBottom: 20,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  dateTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateMonthText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  monthChevron: {
    marginLeft: 5,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCircle: {
    width: 40,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5,
  },
  dayInactive: {
    backgroundColor: '#F3F2E7',
  },
  dayActive: {
    backgroundColor: '#FF7043',
  },
  dayLabel: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: '#000',
    marginBottom: 5,
  },
  dayDate: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  dayDateActive: { 
    color: '#FFF', 
  },
  ticketsFoundText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 20,
  },
  ticketList: {
  },
  spacer: {
    height: 100,
  },
});

export default TicketsScreen;