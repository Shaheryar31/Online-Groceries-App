import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList
} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import Carry from '../Assests/Carry.png'
import banner from '../Assests/banner.png'
import ProductCard from '../Components/ProductCard';
import { BestSelling } from '../Data/BestSelling';
import { ExclusiveOffer } from '../Data/ExclusiveOffer';
import { Groceries } from '../Data/Groceries';
import GroceryCard from '../Components/GroceryCard';
import { GroceriesCard } from '../Data/GroceriesCard';

const { height, width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} >
      <ScrollView contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imgContainer}>
          <Image source={Carry} style={styles.carryPic} />
        </View>
        <TouchableOpacity style={styles.locationContain} onPress={() => navigation.navigate('Location')}>
          <Icon
            name="location-pin"
            size={24}
            color="#393636"
          />
          <Text style={styles.locationText}>Dhaka, Banassre</Text>
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Icon
            style={styles.icon}
            name="search"
            size={24}
            color="#393636"
          />
          <TextInput
            style={styles.textInput}
            placeholder="Search Store"
            keyboardType="default"
          />
        </View>
        <TouchableOpacity>
          <Image source={banner} style={styles.banner} resizeMode="contain" />
        </TouchableOpacity>

        {/* Exclusive Offer */}
        <View style={styles.heading}>
          <Text style={styles.title}>Exclusive Offer</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}> See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={ExclusiveOffer}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductCard item={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
        {/* BestSelling */}
        <View style={styles.heading}>
          <Text style={styles.title}>Best Selling</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}> See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={BestSelling}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductCard item={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
        {/* Groceries */}
        <View style={styles.heading}>
          <Text style={styles.title}>Groceries</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}> See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={GroceriesCard}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <GroceryCard item={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
        <FlatList
          data={Groceries}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductCard item={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCFCFC', },
  scrollContent: { paddingBottom: 40, },
  imgContainer: { marginTop: 30 },
  carryPic: { alignSelf: 'center', },
  locationContain: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 15, paddingBottom: 15 },
  locationText: { color: '#4C4F4D', fontSize: 16 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F2F3F2', borderRadius: 15,
    marginHorizontal: 24, height: height * 0.08, marginVertical: 1,
  },
  icon: { paddingLeft: 12 },
  textInput: { fontSize: 16, },
  banner: {
    marginHorizontal: 24, width: width - 48,
    resizeMode: 'contain', borderRadius: 15
  },
  heading: { marginHorizontal: 24, marginVertical: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, color: '#181725', fontWeight: '700' },
  seeAllText: { fontSize: 16, color: '#53B175', fontWeight: 'semibold' },
})