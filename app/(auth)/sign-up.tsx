import { Link } from "expo-router";
import React from 'react';
import { View, Text } from 'react-native';

const SignUp = () => {
    return (
        <View>
            <Text>ComponentName</Text>
           <Link href="/(auth)/sign-in"> Sign in</Link>
        </View>
    );
};

export default SignUp;


