import React from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MainButton from '../Components/MainButton';
import blur from '../Assests/blur.png';
import LocationPic from '../Assests/LocationPic.png';

const { height, width } = Dimensions.get('window');

export default function Location({navigation}) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <ImageBackground source={blur} style={styles.bg} resizeMode="cover" />

                <Image source={LocationPic} style={styles.locationPic} />

                <View style={styles.header}>
                    <Text style={styles.title}>Select Your Location</Text>
                    <Text style={styles.subTitle}>
                        Switch on your location to stay in tune with what’s happening in your area
                    </Text>
                </View>

                {/* Zone Section */}
                <Text style={styles.label}>Your Zone</Text>
                <TouchableOpacity style={styles.inputRow}>
                    <Text style={styles.inputText}>Banasree</Text>
                    <Icon name="keyboard-arrow-down" size={28} color="#7C7C7C" />
                </TouchableOpacity>
                <View style={styles.divider} />

                {/* Area Section */}
                <Text style={styles.label}>Your Area</Text>
                <TouchableOpacity style={styles.inputRow}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type your area"
                        keyboardType="default"
                    />
                    <Icon name="keyboard-arrow-down" size={28} color="#7C7C7C" />
                </TouchableOpacity>
                <View style={styles.divider} />

                {/* Submit Button */}
                <View style={styles.buttonWrapper}>
                    <MainButton
                        title="Submit"
                        backgroundColor="#53B175"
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
    container: { flex: 1, backgroundColor: '#FCFCFC', },
    scrollContent: { paddingBottom: 40, },
    bg: { width, height: height * 0.5, },
    locationPic: { position: 'absolute', alignSelf: 'center', top: height * 0.2, },
    header: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, },
    title: { fontSize: 26, color: '#181725', fontWeight: 'bold', textAlign: 'center', },
    subTitle: { fontSize: 16, color: '#7C7C7C', textAlign: 'center', paddingTop: 15, marginBottom: 40, },
    label: { marginTop: 40, marginLeft: 24, fontSize: 16, color: '#7C7C7C', },
    inputRow: { marginTop: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 24, },
    inputText: { fontSize: 18, color: '#181725', },
    textInput: { flex: 1, fontSize: 16, },
    divider: { borderBottomWidth: 1, borderBottomColor: '#7C7C7C', marginTop: 14, marginHorizontal: 24, },
    buttonWrapper: { marginTop: 40, marginHorizontal: 20, marginBottom: 20, },
});
