import React, { useContext } from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { FavoritesContext } from "../Components/FavoritesContext";
import Icon from "react-native-vector-icons/Octicons";
import MainButton from "../Components/MainButton";
import { useNavigation } from "@react-navigation/native";   // ✅ Add this

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);
  const navigation = useNavigation(); // ✅ Hook for navigation

  if (!favorites || favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favorites yet!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("ProductDetail", { product: item })} // ✅ Navigate with data
          >
            <View style={styles.card}>
              {/* Image */}
              <Image source={item.images[0]} style={styles.image} />

              {/* Middle section: title + desc */}
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
              </View>

              {/* Price + Arrow */}
              <View style={styles.rightSection}>
                <Text style={styles.price}>${item.price}</Text>
                <Icon name="chevron-right" size={22} color="#7C7C7C" />
              </View>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* ✅ Fixed button */}
      <View style={styles.buttonWrapper}>
        <MainButton
          title="Add All To Cart"
          backgroundColor="#53B175"
          textColor="#FFFFFF"
          borderRadius={19}
          paddingVertical={20}
        />
      </View>
    </View>
  );
};

export default Favorites;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFFFFF" },
  emptyText: { fontSize: 18, fontWeight: "bold", color: "#7C7C7C" },

  card: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingBottom: 15,
    position: "relative",
  },
  image: { width: 60, height: 60, resizeMode: "contain", marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  desc: { fontSize: 12, color: "#7C7C7C", marginTop: 2 },

  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#181725",
    marginRight: 6,
  },

  buttonWrapper: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
});
