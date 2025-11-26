import { StyleSheet } from "react-native";
import { colors } from "../../components/styles/colors";

export const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: colors.background,
    },
    centeredContentContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        backgroundColor: "#000000",
        justifyContent: 'center',
        alignContent: 'center'
    },
    containerView: {
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',

    },
    containerText: {
        backgroundColor: '#03e2ffff',
        marginTop: 16,
        paddingVertical: 8,
        borderWidth: 2,
        borderRadius: 4,
        padding: 16,
        marginBottom: 30,
        width: '100%',

    },
    tittle: {
        textAlign: 'center',
        color: '#000000',
        fontWeight: 'bold',
        fontSize: 24,
        
    },
    textSecundary: {
        textAlign: 'justify',
        paddingHorizontal: 20,
    },
     imageView: {
        width: '60%',
        height: 200,
        alignSelf: 'center',
        borderRadius:12,
        borderWidth:2,
    },
})