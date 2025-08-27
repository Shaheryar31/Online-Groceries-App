import { StyleSheet, Text, TouchableOpacity, onPress } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function CircleButton({ onPress, size = 70, bg = '#4CAF50', color = '#fff' }) {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.btn, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
            <Icon name="chevron-right" size={size * 0.5} color={color} />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    btn: { justifyContent: 'center', alignItems: 'center', elevation: 3 }
})