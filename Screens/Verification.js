import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Keyboard,
    ImageBackground,
    Dimensions,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import CircleButton from '../Components/CircleButton';
import blur from '../Assests/blur.png'

const { height, width } = Dimensions.get('window');


export default function Verification({ navigation }) {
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
                <Text style={styles.title}>Enter your 4-digit code</Text>
                <Text style={styles.subTitle}>Code</Text>
                <TextInput
                    style={styles.codeInput}
                    placeholder='-  -  -  -'
                    keyboardType='number-pad'
                    maxLength={4}
                />
            </View>
            <View style={styles.divider} />

            {/* Floating Circle Button */}
            <View
                style={[styles.btn,
                { bottom: isKeyboardVisible ? 10 : 30 }]}
            >
                <TouchableOpacity><Text style={styles.resendText}>Resend Code</Text></TouchableOpacity>

                <CircleButton onPress={() => navigation.navigate('LogIn')} />
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    bg: { width, height: height * 0.5, },
    content: { flex: 1, marginVertical: 190, position: 'absolute' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#181725', marginLeft: 24 },
    subTitle: { fontSize: 16, color: '#7C7C7C', marginTop: 20, marginLeft: 24, marginBottom: 10 },
    codeInput: { fontSize: 16, marginHorizontal: 22, },
    divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', marginHorizontal: 24, },

    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',  // 👈 dono ko opposite side pe kar dega
        marginHorizontal: 24,
        position: 'absolute',
        left: 0,
        right: 0,
    },
    resendText: { color: '#53B175', fontWeight: 'bold', fontSize: 16, }
});