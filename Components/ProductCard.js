import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';


const ProductCard = ({ item }) => {
    const navigation = useNavigation();
    return (

        <TouchableOpacity
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
            style={styles.card}>
            <Image source={item.images[0]} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <View style={styles.row}>
                <Text style={styles.price}>${item.price}</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Icon name="add" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FCFCFC',
        borderRadius: 12,
        padding: 10,
        marginHorizontal: 8,
        width: 160,
        borderWidth: 1,
        borderColor: '#E2E2E2'
    },
    image: {
        width: 120,
        height: 100,
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    title: {
        fontWeight: 'bold',
        marginTop: 6,
        color: '#181725'
    },
    desc: {
        fontSize: 12,
        color: '#7C7C7C',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        alignItems: 'center',
    },
    price: {
        fontWeight: 'bold',
        fontSize: 14,
        color: '#181725'
    },
    addBtn: {
        backgroundColor: '#53B175',
        borderRadius: 10,
        padding: 4,
    },
});
