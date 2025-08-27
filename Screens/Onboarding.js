import { StyleSheet, Text, View, SafeAreaView, Image, ImageBackground, Dimensions } from 'react-native';
import React from 'react';
import GetStartedPic from '../Assests/GetStartedPic.png';
import Logo from '../Assests/Logo.png';
import MainButton from '../Components/MainButton';

const { height, width } = Dimensions.get("window");

export default function Onboarding({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={GetStartedPic}
                style={styles.GetStartedPic}
                resizeMode="cover"
            >
                <View style={styles.overlay}>
                    <Image
                        source={Logo}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.title}>Welcome</Text>
                    <Text style={styles.title}>to our store</Text>
                    <Text style={styles.subtitle}>
                        Get your groceries in as fast as one hour
                    </Text>
                </View>
                <View style={styles.button}>
                    <MainButton
                        title={'Get Started'}
                        backgroundColor={'#53B175'}
                        textColor={'#FFFFFF'}
                        borderRadius={width * 0.05} // dynamic radius
                        paddingVertical={height * 0.025} // responsive padding
                        paddingHorizontal={width * 0.25} // responsive button width
                        onPress={() => navigation.navigate('SignIn')}
                    />
                </View>
            </ImageBackground>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    GetStartedPic: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: width,
        height: height,
    },
    logo: {
        marginBottom: height * 0.03,
        width: width * 0.2,
        height: height * 0.1,
    },
    overlay: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: width * 0.12, // responsive title size
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        lineHeight: width * 0.14,
    },
    subtitle: {
        fontSize: width * 0.045, // responsive subtitle
        color: '#fff',
        marginTop: height * 0.01,
        textAlign: 'center',
        paddingHorizontal: width * 0.1,
    },
    button: {
        marginTop: height * 0.05,
        marginBottom: height * 0.07,
    },
});
