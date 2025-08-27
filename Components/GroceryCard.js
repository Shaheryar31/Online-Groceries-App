import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const GroceryCard = ({ item }) => {
    return (
        <View style={[styles.card, { backgroundColor: item.bgColor }]}>
            <Image source={item.images[0]} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
        </View>
    );
};

export default GroceryCard;

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 8,
        marginVertical: 10,
        alignItems: 'center',
        width: 240,
        height: 100,
        flexDirection: 'row',
        elevation: 1,
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    title: {
        paddingLeft: 10,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
});
