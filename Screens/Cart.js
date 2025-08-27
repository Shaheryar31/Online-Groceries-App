import React, { useContext, useMemo } from "react";
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { CartContext } from "../Components/CartContext";
import QuantitySelector from "../Components/QuantitySelector";
import Icon from "react-native-vector-icons/EvilIcons";
import MainButton from '../Components/MainButton';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  // 🧮 Total price calculate
  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  if (!cartItems || cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No items in cart</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.cartId} // 🔑 use cartId instead of id
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Image */}
            <Image source={item.images[0]} style={styles.image} />

            {/* Middle section: title + desc + qty */}
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.bottomRow}>
                {/* Quantity left */}
                <QuantitySelector
                  quantity={item.quantity}
                  price={item.price}
                  onUpdateQuantity={(q) => updateQuantity(item.cartId, q)}
                  onRemove={() => removeFromCart(item.cartId)}
                />
              </View>
            </View>

            {/* Cut Icon */}
            <TouchableOpacity
              style={styles.cutBtn}
              onPress={() => removeFromCart(item.cartId)}
            >
              <Icon name="close" size={28} color="#7C7C7C" />
            </TouchableOpacity>
          </View>
        )}
      />
      <View style={styles.buttonWrapper}>
        <MainButton
          title="Go to Checkout"
          backgroundColor="#53B175"
          textColor="#FFFFFF"
          borderRadius={19}
          paddingVertical={20}
        />
      </View>
    </View>

  );
};

export default Cart;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, fontWeight: "bold", color: "#7C7C7C" },

  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingBottom: 15,
    position: "relative",
  },
  image: { width: 60, height: 60, resizeMode: "contain", marginRight: 10 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  desc: { fontSize: 12, color: "#7C7C7C", marginBottom: 8 },

  bottomRow: {
    marginHorizontal: 2,
    marginTop: 6,
  },
  price: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  cutBtn: {
    position: "absolute",
    top: 0,
    right: 0,
    padding: 5,
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 22,
  },
  buttonWrapper: { marginTop: 24, marginHorizontal: 20, marginBottom: 20, },

});
