import {
    StyleSheet,
    Text,
    View,
    ImageBackground,
    Dimensions,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
} from 'react-native'
import React from 'react'
import { useState } from 'react';
import blur from '../Assests/blur.png'
import Carry from '../Assests/Carry.png'
import Icon from 'react-native-vector-icons/MaterialIcons';
import MainButton from '../Components/MainButton';

const { height, width } = Dimensions.get('window');

export default function LogIn({ navigation }) {
    const [secureText, setSecureText] = useState(true);
    return (
        <SafeAreaView style={styles.container} >
            <ScrollView contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}>
                <ImageBackground source={blur} style={styles.bg} resizeMode="cover" />

                <Image source={Carry} style={styles.carryPic} />
                <View style={styles.header}>
                    < Text style={styles.title}>Loging</Text>
                    < Text style={styles.subTitle}>Enter your emails and password</Text>
                </View>
                <View style={styles.emailContain} >
                    < Text style={styles.emailText}>Email</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Enter Email"
                        keyboardType="email-address"

                    />
                </View>
                <View style={styles.divider} />
                < Text style={styles.passwordText}>Password</Text>
                <View style={styles.passwordContain} >
                    <TextInput
                        style={styles.textInput}
                        placeholder="Enter Password"
                        keyboardType="default"
                        secureTextEntry={secureText}
                    />
                    <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                        <Icon
                            name={secureText ? 'visibility-off' : 'visibility'}
                            size={24}
                            color="#7C7C7C"
                        />
                    </TouchableOpacity>
                </View>
                <View style={styles.divider} />
                <TouchableOpacity>
                    < Text style={styles.forgotPassword}>Forgot Password?</Text>
                </TouchableOpacity>
                <View style={styles.buttonWrapper}>
                    <MainButton
                        title="Log In"
                        backgroundColor="#53B175"
                        textColor="#FFFFFF"
                        borderRadius={19}
                        paddingVertical={20}
                        onPress={() => navigation.replace("Main")}
                    />
                </View>
                <View style={styles.signUpContain}>
                    < Text>Don’t have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                        < Text style={styles.signUpText}> Singup</Text>
                    </TouchableOpacity>
                </View>


            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FCFCFC', },
    scrollContent: { paddingBottom: 40, },
    bg: { width, height: height * 0.5, },
    carryPic: { position: 'absolute', alignSelf: 'center', top: height * 0.15, },
    header: { position: 'absolute', paddingVertical: height * 0.35, paddingHorizontal: 24, },
    title: { fontSize: 26, color: '#181725', fontWeight: '700' },
    subTitle: { fontSize: 16, color: '#7C7C7C', paddingTop: 10, },
    emailContain: { marginVertical: 10, paddingHorizontal: 24 },
    emailText: { fontSize: 16, color: '#7C7C7C', },
    passwordContain: { paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    passwordText: { fontSize: 16, color: '#7C7C7C', paddingTop: 18, marginHorizontal: 24 },
    textInput: { fontSize: 16, },
    divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', marginHorizontal: 24, },
    forgotPassword: { color: '#181725', marginTop: 20, textAlign: 'right', marginHorizontal: 24, fontSize: 14 },
    buttonWrapper: { marginTop: 20, marginHorizontal: 20, marginBottom: 20, },
    signUpContain: { flexDirection: 'row', justifyContent: 'center' },
    signUpText: { color: '#53B175', fontWeight: '600' },
})