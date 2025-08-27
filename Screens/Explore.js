import {
  StyleSheet,
  View,
  Dimensions,
  SafeAreaView,
  TextInput,
  FlatList
} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import { FindCard } from '../Data/FindCard';
import FindProductCard from '../Components/FindProductCards';
import { Items } from '../Data/Items';
import ItemList from '../Components/ItemList';

const { height, width } = Dimensions.get('window');

export default function Explore({ navigation }) {
  return (
    <SafeAreaView style={styles.container} >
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
      <FlatList
        data={FindCard}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FindProductCard item={item}
          onPress={() => navigation.navigate("ItemPage", { categoryId: item.id })} />}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCFCFC', },
  scrollContent: { paddingBottom: 40, },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F2F3F2', borderRadius: 15,
    marginHorizontal: 24, height: height * 0.08, marginVertical: 24,
  },
  icon: { paddingLeft: 12 },
  textInput: { fontSize: 16, },
})