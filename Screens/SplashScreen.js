import { StyleSheet, Text, View, SafeAreaView, Image } from 'react-native';
import React, { useEffect } from 'react';
import Logo from '../Assests/Logo.png';

export default function SplashScreen({ navigation }) {

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace("Onboarding"); // replace so back button na aaye
        }, 3000); // 3 sec

        return () => clearTimeout(timer); // cleanup
    }, [navigation]);

    return (
        <SafeAreaView style={styles.main}>
            <View style={styles.container}>
                <View style={styles.row}>
                    <Image
                        source={Logo}
                        style={styles.logo}
                    />
                    <View>
                        <Text style={styles.text1}>nectar</Text>
                        <Text style={styles.text2}>online groceries</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: '#53B175',
        flexDirection: 'row',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        marginRight: 10,
        resizeMode: 'contain',
        height: 50,
        width: 50,
    },
    text1: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        letterSpacing: 2,
    },
    text2: {
        fontSize: 14,
        color: '#FFFFFF',
        letterSpacing: 2,
        marginTop: -10,
    },
});
