import { StyleSheet, Text, View, Image, SafeAreaView, ScrollView, Dimensions, TextInput, TouchableOpacity } from 'react-native';
import Signin from '../Assests/Signin.png';
import MainButton from '../Components/MainButton';
import Google from '../Assests/Google.png';
import Fb from '../Assests/Fb.png';
import flag from '../Assests/flag.png';

const { height } = Dimensions.get('window');

export default function SignIn({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                {/* Top Image */}
                <Image source={Signin} resizeMode="cover" style={styles.pic} />

                {/* Headings */}
                <View style={styles.textBlock}>
                    <Text style={styles.title}>Get your groceries</Text>
                    <Text style={styles.title}>with nectar</Text>
                </View>

                {/* Phone Input */}
                <TouchableOpacity style={styles.countryContainer} onPress={() => navigation.navigate('Number')}>
                    <Image style={styles.countryflag} source={flag} />
                    <Text style={styles.countryNumber}> +821</Text>
                </TouchableOpacity>

                {/* Social Login */}
                <Text style={styles.subtitle}>Or connect with social media</Text>

                <View style={styles.section}>
                    <MainButton
                        title="Continue with Google"
                        icon={Google}
                        iconSize={20}
                        backgroundColor="#5383EC"
                        textColor="#FFFFFF"
                        borderRadius={19}
                        paddingVertical={20}
                    />
                </View>

                <View style={styles.section}>
                    <MainButton
                        title="Continue with Facebook"
                        icon={Fb}
                        iconSize={20}
                        backgroundColor="#4A66AC"
                        textColor="#FFFFFF"
                        borderRadius={19}
                        paddingVertical={20}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    scroll: { paddingBottom: 40 },
    pic: { width: '100%', height: height * 0.5 },
    textBlock: { marginTop: 50, marginLeft: 24 },
    title: { fontSize: 26, fontWeight: '600', color: '#030303' },
    section: { marginHorizontal: 20, marginBottom: 20 },
    subtitle: { color: '#828282', fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 20 },
    countryContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, paddingHorizontal: 5 },
    countryflag: { margin: 24 },
    countryNumber: { fontSize: 18, fontWeight: '600', color: '#030303' }
});
