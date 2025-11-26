import {  StyleSheet } from "react-native";

export const style = StyleSheet.create({
    imageView: {
        width: '50%',
        height: 100,
        alignSelf: 'center',
        borderRadius:12,
        borderWidth:2,
    },

    textprincipal: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 20,
        textAlign: 'center',
        padding: 10,
    },

    textInput: {
        width: '90%',
        height: 52,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        borderWidth: 2,
        alignSelf: 'center',
        color: '#000',
        textAlign: 'center',
    },

    buttonInput: {
        marginTop: 20,
        width: '90%',
        alignSelf: 'center',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    mensagemInput: {
        marginTop: 20,
        fontSize: 20,
        color: '#000',
        textAlign: 'justify'
    },
});