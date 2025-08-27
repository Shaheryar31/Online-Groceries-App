import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';


const { width } = Dimensions.get('window');
// 🔑 do column layout ke liye dynamic width
const cardWidth = (width / 2) - 24;

const ItemList = ({ item }) => {
    const navigation = useNavigation();

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
        >
            <View style={styles.card}>
                <Image source={item.images[0]} style={styles.image} />
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
                <View style={styles.row}>
                    <Text style={styles.price}>${item.price}</Text>
                    <TouchableOpacity style={styles.addBtn}>
                        <Icon name="add" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default ItemList;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FCFCFC',
        borderRadius: 12,
        padding: 10,
        margin: 8,
        width: cardWidth,
        borderWidth: 1,
        borderColor: '#E2E2E2',
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 90,
        resizeMode: 'contain',
        marginBottom: 6,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 14,
        color: '#181725',
        textAlign: 'center',
    },
    desc: {
        fontSize: 12,
        color: '#7C7C7C',
        textAlign: 'center',
        marginTop: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        alignItems: 'center',
        width: '100%',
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
