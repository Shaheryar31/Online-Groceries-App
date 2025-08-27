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
    SafeAreaViewComponent,
} from 'react-native'
import React from 'react'
import { useState } from 'react';
import blur from '../Assests/blur.png'
import Carry from '../Assests/Carry.png'
import Icon from 'react-native-vector-icons/MaterialIcons';
import MainButton from '../Components/MainButton';

const { height, width } = Dimensions.get('window');


export default function SignUp({ navigation }) {
    const [secureText, setSecureText] = useState(true);

    return (
        <SafeAreaView style={styles.container} >
            <ScrollView contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}>
                <ImageBackground source={blur} style={styles.bg} resizeMode="cover" />

                <Image source={Carry} style={styles.carryPic} />
                <View style={styles.header}>
                    < Text style={styles.title}>Sign Up</Text>
                    < Text style={styles.subTitle}>Enter your credentials to continue</Text>
                </View>

                <View style={styles.form}>
                    {/* Username */}
                    <Text style={styles.label}>Username</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Username"
                        />
                    </View>
                    <View style={styles.divider} />

                    {/* Email */}
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Email"
                            keyboardType="email-address"
                        />
                    </View>
                    <View style={styles.divider} />

                    {/* Password */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Password"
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
                </View>
                {/* Terms */}
                <View style={styles.termsContain}>
                    <Text style={styles.termText}>
                        By continuing you agree to our
                    </Text>
                    <TouchableOpacity>
                        <Text style={styles.link}> Terms of Service</Text>
                    </TouchableOpacity>
                    <Text style={styles.termText}>and</Text>
                    <TouchableOpacity>
                        <Text style={styles.link}> Privacy Policy.</Text>
                    </TouchableOpacity>
                </View>
                {/* Button */}
                <View style={styles.buttonWrapper}>
                    <MainButton
                        title="Sign Up"
                        backgroundColor="#53B175"
                        textColor="#FFFFFF"
                        borderRadius={19}
                        paddingVertical={20}
                    />
                </View>

                {/* Already have account */}
                <View style={styles.logInContain}>
                    <Text>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('LogIn')}>
                        <Text style={styles.loginText}>Log In</Text>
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
    form: { marginHorizontal: 24, },
    inputWrapper: { flexDirection: 'row', alignItems: 'center', height: 50, },
    label: { fontSize: 16, color: '#7C7C7C', marginTop: 16, },
    input: { flex: 1, fontSize: 16, },
    divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', },
    termsContain: { marginTop: 20, marginHorizontal: 24, flexDirection: 'row', flexWrap: 'wrap' },
    termText: { color: '#7C7C7C' },
    link: { color: '#53B175', fontWeight: '600', },
    buttonWrapper: { marginTop: 20, marginHorizontal: 20, marginBottom: 20, },
    logInContain: { flexDirection: 'row', justifyContent: 'center' },
    loginText: { color: '#53B175', fontWeight: '600' },
})