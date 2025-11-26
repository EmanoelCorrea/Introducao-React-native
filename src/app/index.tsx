import React from "react";
import { View, Text, ScrollView, Image } from "react-native"
import { styles } from './StyleSheets/indexStyles'
import { ButtonC } from "../components/button";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function AppTeste() {

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <ScrollView style={styles.scrollView} contentContainerStyle={styles.centeredContentContainer}>
                    <Image
                        style={styles.imageView}
                        source={{
                            uri: 'https://pbs.twimg.com/media/FZrivddWAAAI8DZ.jpg',
                        }}
                    />
                    <View style={styles.containerView}>
                        <View style={styles.containerText}>
                            <Text style={styles.tittle}>SEJA BEM VINDO</Text>
                        </View>
                        <ButtonC title="Entrar" onPress={() => { router.push('/principal') }} />
                    </View>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}
