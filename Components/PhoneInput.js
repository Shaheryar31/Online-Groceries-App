import React, { useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';

export default function PhoneInputField({ defaultCode = "PK", onChangeFormatted }) {
    const phoneInput = useRef(null);
    const [value, setValue] = useState('');

    return (
        <PhoneInput
            ref={phoneInput}
            defaultValue={value}
            defaultCode={defaultCode}
            layout="first"
            containerStyle={styles.phoneContainer}
            textContainerStyle={styles.textInput}
            onChangeText={text => setValue(text)}
            onChangeFormattedText={formattedValue => {
                if (onChangeFormatted) onChangeFormatted(formattedValue);
            }}
        />
    );
}

const styles = StyleSheet.create({
    phoneContainer: { height: 60, width: '100%', backgroundColor: 'transparent', },
    textInput: { paddingVertical: 0, backgroundColor: 'transparent' },
});
