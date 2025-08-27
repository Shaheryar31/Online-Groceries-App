// Components/QuantitySelector.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';


const QuantitySelector = ({ price, onQuantityChange }) => {
    const [quantity, setQuantity] = useState(1);

    const increase = () => {
        const newQty = quantity + 1;
        setQuantity(newQty);
        onQuantityChange?.(newQty);
    };

    const decrease = () => {
        if (quantity > 1) {
            const newQty = quantity - 1;
            setQuantity(newQty);
            onQuantityChange?.(newQty);
        }
    };

    return (
        <View style={styles.container}>
            {/* Left side: minus, qty, plus */}
            <View style={styles.leftRow}>
                <TouchableOpacity onPress={decrease} style={styles.btn}>
                    <Icon
                        name="minus"
                        size={24}
                        color="#B3B3B3"
                    />
                </TouchableOpacity>
                <View style={styles.qtyBox}>
                    <Text style={styles.qtyText}>{quantity}</Text>
                </View>
                <TouchableOpacity onPress={increase} style={styles.btn}>
                    <Icon
                        name="plus"
                        size={24}
                        color="#53B175"
                    />
                </TouchableOpacity>
            </View>

            {/* Right side: Price */}
            <Text style={styles.price}>${(price * quantity).toFixed(2)}</Text>
        </View>
    );
};

export default QuantitySelector;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    leftRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btn: {
        padding: 8,
        borderRadius: 8,
    },
    symbol: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#7C7C7C',
    },
    qtyBox: {
        width: 35,
        height: 35,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E2E2E2',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 6,
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#181725',
    },
});
