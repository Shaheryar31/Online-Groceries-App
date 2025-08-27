import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Octicons';
import MainButton from '../Components/MainButton';
import QuantitySelector from '../Components/QuantitySelector';
import { CartContext } from '../Components/CartContext';
import { useContext, useState } from "react";
import { FavoritesContext } from "../Components/FavoritesContext";


const { height, width } = Dimensions.get('window');

const ProductDetail = ({ route, navigation }) => {
  const { product } = route.params;
  const [totalPrice, setTotalPrice] = React.useState(product.price);
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  const { addToFavorites, removeFromFavorites, favorites } = useContext(FavoritesContext);
  const [isFav, setIsFav] = useState(
    favorites.some((item) => item.id === product.id) // check already fav?
  );


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.bgblur}>
          <Image source={product.images[0]} style={styles.image} />
        </View>
        <View style={styles.header}>
          <Text style={styles.title}>{product.title}</Text>
          <TouchableOpacity
            onPress={() => {
              if (isFav) {
                removeFromFavorites(product.id);
                setIsFav(false);
              } else {
                addToFavorites(product);
                setIsFav(true);
              }
            }}
          >
            <Icon
              name={isFav ? "heart-fill" : "heart"}
              size={24}
              color={isFav ? "red" : "#393636"}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.desc}>{product.description}</Text>
        <View style={styles.selector}>
          <QuantitySelector
            price={product.price}
            onQuantityChange={(qty) => setTotalPrice(product.price * qty)}
          />
        </View>
        <View style={styles.divider} />

        {/* Product Detail */}
        <View style={styles.inputRow}>
          <Text style={styles.inputText}>Product Detail</Text>


          <TouchableOpacity>
            <Icon name="chevron-down" size={24} color="#7C7C7C" />
          </TouchableOpacity>


        </View>
        <Text style={styles.productDesc}>Apples are nutritious. Apples may be good for weight loss. apples may be good for your heart. As part of a healtful and varied diet.</Text>
        <View style={styles.divider} />
        <View style={styles.inputRow}>

          {/* Nutritions */}
          <Text style={styles.inputText}>Nutritions</Text>
          <TouchableOpacity style={styles.gmContain}>
            <Text >100gr </Text>
            <Icon name="chevron-right" size={24} color="#7C7C7C" />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />

        {/* Review */}
        <View style={styles.inputRow}>
          <Text style={styles.inputText}>Review</Text>
          <TouchableOpacity style={styles.iconRow}>
            <Icon name="star-fill" size={18} color="#F3603F" />
            <Icon name="star-fill" size={18} color="#F3603F" />
            <Icon name="star-fill" size={18} color="#F3603F" />
            <Icon name="star-fill" size={18} color="#F3603F" />
            <Icon name="star-fill" size={18} color="#F3603F" />

            <Icon name="chevron-right" size={24} color="#7C7C7C" />
          </TouchableOpacity>
        </View>

        {/* Button */}
        <View style={styles.buttonWrapper}>
          <MainButton
            title="Add To Basket"
            backgroundColor="#53B175"
            textColor="#FFFFFF"
            borderRadius={19}
            paddingVertical={20}
            onPress={() => {
              addToCart(product, quantity);
              navigation.navigate("Main", { screen: "Cart" }); // cart screen pe bhej do
            }}

          />
        </View>
      </ScrollView>
    </SafeAreaView>

  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCFCFC', },
  scrollContent: { paddingBottom: 40, },
  bgblur: {
    width, height: height * 0.5,
    backgroundColor: '#F2F3F2', borderBottomRightRadius: 20, borderBottomLeftRadius: 20, alignItems: 'center',
    justifyContent: 'center'
  },
  image: { width: "70%", height: "70%", resizeMode: "contain", },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 24, paddingTop: 12 },
  title: { fontSize: 20, fontWeight: "bold", color: "#181725", },
  desc: { fontSize: 14, color: "#7C7C7C", marginVertical: 10, marginHorizontal: 24, },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  selector: {
    marginHorizontal: 20,
    marginTop: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#181725",
    marginHorizontal: 24,
    textAlign: 'right,'
  },
  divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', marginHorizontal: 24, marginVertical: 12, },
  inputRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 24, },
  inputText: { fontSize: 16, color: '#181725', fontWeight: '600' },
  productDesc: {
    fontSize: 14, color: "#7C7C7C", marginVertical: 10, marginHorizontal: 24, lineHeight: 20,
  },
  iconRow: { flexDirection: 'row', alignItems: 'center', gap: 7, },
  buttonWrapper: { marginTop: 24, marginHorizontal: 20, marginBottom: 20, },
  gmContain: { backgroundColor: '#7C7C7C50', borderRadius: 5, flexDirection: 'row', alignItems: 'center' }
});