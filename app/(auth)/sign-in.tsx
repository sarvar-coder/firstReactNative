import React from 'react';
import { View, Text } from 'react-native';
import {Link} from "expo-router";
import SignUp from "@/app/(auth)/sign-up";

const SignIn = () => {
    return (
        <View>
            <Text>ComponentName</Text>
            <Link href="/(auth)/sign-up">Create account</Link>
        </View>
    );
};

export default SignIn;