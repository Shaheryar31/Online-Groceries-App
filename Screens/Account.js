import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import MainButton from '../Components/MainButton';


const Account = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }} // Dummy Profile Image
          style={styles.profileImage}
        />
        <View style={styles.profileInfo}>
          <Text style={styles.name}>Afsar Hossen</Text>
          <Text style={styles.email}>lmshuvo97@gmail.com</Text>
        </View>
        <TouchableOpacity>
          <Icon name="edit" size={20} color="#53B175" />
        </TouchableOpacity>
      </View>

      {/* Options List */}
      <View style={styles.menuContainer}>
        <MenuItem title="Orders" icon="shopping-bag" />
        <MenuItem title="My Details" icon="person" />
        <MenuItem title="Delivery Address" icon="location-on" />
        <MenuItem title="Payment Methods" icon="credit-card" />
        <MenuItem title="Promo Code" icon="local-offer" />
        <MenuItem title="Notifications" icon="notifications" />
        <MenuItem title="Help" icon="help-outline" />
        <MenuItem title="About" icon="info" />
        <View style={styles.buttonWrapper}>
          <MainButton
            title="Log Out"
            backgroundColor="#F2F3F2"
            textColor="#53B175"
            borderRadius={19}
            paddingVertical={20}
          />
        </View>
      </View>
    </ScrollView >
  );
};

// ✅ Reusable component for menu items
const MenuItem = ({ title, icon }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuLeft}>
      <Icon name={icon} size={22} color="#181725" />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Icon name="chevron-right" size={26} color="#7C7C7C" />
  </TouchableOpacity>

);

export default Account;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20, paddingTop: 20 },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  profileInfo: { flex: 1 },
  name: { fontSize: 18, fontWeight: "bold", color: "#181725" },
  email: { fontSize: 14, color: "#7C7C7C" },

  menuContainer: { borderTopWidth: 1, borderColor: "#eee" },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  menuLeft: { flexDirection: "row", alignItems: "center" },
  menuText: { marginLeft: 15, fontSize: 16, color: "#181725" },
  buttonWrapper: { marginTop: 24, marginHorizontal: 20, marginBottom: 40, },

});
