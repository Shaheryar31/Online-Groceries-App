// Banner.js
import React from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";
import banner from '../Assests/banner.png'
const { height, width } = Dimensions.get('window');


const Banner = () => {
    return (
        <View style={styles.container}>
            {/* Left Image (Vegetables) */}
            <Image
                source={banner} // apni image ka path yahan dena
                style={styles.leftImage}
                resizeMode="contain"
            />

            {/* Text Content */}
            <View style={styles.textContainer}>
                <Text style={styles.title}>Fresh Vegetables</Text>
                <Text style={styles.subtitle}>Get Up To 40% OFF</Text>
            </View>

            {/* Right Decoration Image */}
            {/* <Image
                source={require("./assets/veg-decor.png")} // dusri decoration wali image
                style={styles.rightImage}
                resizeMode="contain"
            /> */}
        </View>
    );
};

export default Banner;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f9fff6",
        borderRadius: 15,
        padding: 15,
        margin: 10,
        elevation: 4, // Android shadow
        shadowColor: "#000", // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    leftImage: {
        position: 'absolute',
        width, height: height * 0.5,
    },
    textContainer: {
        flex: 1,
        marginHorizontal: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000",
    },
    subtitle: {
        fontSize: 14,
        color: "green",
        marginTop: 5,
    },
    rightImage: {
        width: 50,
        height: 50,
    },
});
