import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity, onPress } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 24;

const FindProductCard = ({ item, onPress }) => {
    return (
        <TouchableOpacity style={[styles.card, { backgroundColor: item.bgColor, borderColor: item.bc }]} onPress={onPress}>
            <Image source={item.images[0]} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
        </TouchableOpacity>
    );
};

export default FindProductCard;

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 16,
        margin: 8,
        alignItems: 'center',
        justifyContent: 'center',
        width: cardWidth,
        height: 170,
        borderWidth: 1,
        elevation: 1,
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#181725',
        textAlign: 'center',
    },
});
