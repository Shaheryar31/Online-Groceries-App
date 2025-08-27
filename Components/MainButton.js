import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'

export default function MainButton({
    title,
    onPress,
    backgroundColor,
    textColor,
    icon,
    iconSize,
    iconStyle,
    textStyle,
    containerStyle,
    borderRadius = 30,
    paddingVertical = 12,
    paddingHorizontal = 20,
}) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                styles.button,
                {
                    backgroundColor,
                    paddingVertical,
                    paddingHorizontal,
                    borderRadius,
                },
                containerStyle,
            ]}
        >
            <View style={styles.innerContainer}>
                {icon && (
                    <Image
                        source={icon}
                        style={[
                            {
                                width: iconSize,
                                height: iconSize,
                                resizeMode: 'contain',
                                marginRight: 10, // icon aur text ke beech space
                            },
                            iconStyle,
                        ]}
                    />
                )}
                <Text style={[
                    {
                        color: textColor,
                        fontSize: 16,
                        fontWeight: 'bold',
                    },
                    textStyle
                ]}>
                    {title}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
    },
    innerContainer: {
        flexDirection: 'row',
        alignItems: 'center', // icon aur text vertically center
        justifyContent: 'center',
    },
});
