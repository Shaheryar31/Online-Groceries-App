import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Keyboard,
    ImageBackground,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import PhoneInput from '../Components/PhoneInput';
import CircleButton from '../Components/CircleButton';
import blur from '../Assests/blur.png'


const { height, width } = Dimensions.get('window');

export default function Number({ navigation }) {
    const [phone, setPhone] = useState('');
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        // Keyboard listeners
        const showSub = Keyboard.addListener('keyboardDidShow', () =>
            setKeyboardVisible(true)
        );
        const hideSub = Keyboard.addListener('keyboardDidHide', () =>
            setKeyboardVisible(false)
        );
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {/* Top section with image */}
            <ImageBackground source={blur} style={styles.bg} resizeMode="cover" />

            {/* Foreground content */}
            <View style={styles.content}>
                <Text style={styles.title}>Enter your mobile number</Text>
                <Text style={styles.subTitle}>Mobile Number</Text>

                <PhoneInput
                    onChangeFormatted={setPhone}
                    containerStyle={{ marginHorizontal: 24 }}
                    textInputStyle={{ fontSize: 18 }}
                />
            </View>
            <View style={styles.divider} />


            {/* Floating Circle Button */}
            <View
                style={[styles.btn,
                { bottom: isKeyboardVisible ? 10 : 30 }]}
            >
                <CircleButton onPress={() => navigation.navigate('Verification')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    bg: { width, height: height * 0.5, },
    content: { flex: 1, marginVertical: 190, position: 'absolute', },
    title: { fontSize: 24, fontWeight: 'bold', color: '#181725', marginLeft: 24 },
    subTitle: { fontSize: 16, color: '#7C7C7C', marginTop: 20, marginLeft: 24, marginBottom: 10 },
    divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', marginHorizontal: 24, },
    btn: { position: 'absolute', right: 20, zIndex: 10 },
});
