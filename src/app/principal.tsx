import React, { useState } from 'react';
import { View, Text, Button, ScrollView, TextInput, Image } from 'react-native';
import { router } from 'expo-router';
import { styles } from './StyleSheets/indexStyles';
import { style } from './StyleSheets/principalStyles';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Dashboard() {
    const [inputText, setInputText] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [mostrarTexto, setMostrarTexto] = useState(false);

    function Enviar() {
        const texto = inputText.trim().toLowerCase();

        if (texto === "") {
            setMensagem("Digite algo antes de enviar!");
            setMostrarTexto(false);
            return;
        }

        if (texto === "sim") {
            setMensagem("Você digitou SIM!");
            setMostrarTexto(true);
        } else {
            setMensagem(`Você digitou: ${inputText}`);
            setMostrarTexto(false);
        }
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>

                <ScrollView style={styles.scrollView}>
                    <View style={styles.containerView}>

                        <Image
                            style={style.imageView}
                            source={{
                                uri: 'https://blog.duolingo.com/content/images/2025/01/cover_why-is-duolingo-free-1.png',
                            }}
                        />    
                                            
                        <Text style={style.textprincipal}>
                            Quer aprender uns paranauer ?
                        </Text>
                    </View>

                    <View>
                        <TextInput
                            style={style.textInput}
                            placeholder="Digite algo..."
                            value={inputText}
                            onChangeText={setInputText}
                        />

                        <View style={style.buttonInput}>
                            <Button title="Enviar" onPress={Enviar} />

                            {mensagem !== "" && (
                                <Text style={style.mensagemInput}>{mensagem}</Text>
                            )}

                            {mostrarTexto && (
                                <View style={style.buttonInput}>
                                    <Text style={style.mensagemInput}>
                                        O inglês moderno não veio apenas de um lugar. Ele é resultado de uma mistura enorme de línguas: germânicas, latinas, francesas, nórdicas e até árabes.
                                        Por isso encontramos palavras como “father” (origem germânica), “information” (origem latina), “café” (francês), “alcohol” (árabe) e muitas outras.
                                        Essa mistura ajuda a explicar por que o inglês tem tantas regras que parecem contraditórias. Na verdade, são heranças de diferentes povos que dominaram a Inglaterra ao longo da história.
                                    </Text>
                                    <Text style={style.mensagemInput}>Uma das características mais curiosas do inglês é a flexibilidade das palavras. Um exemplo clássico é “set”, que tem mais de 400 significados diferentes e é considerada a palavra mais “versátil” da língua.
                                        Ela pode significar: ajustar (set the alarm), conjunto (a set of tools), filmagem (movie set), endurecer (cement sets), colocar (set the table) e muito mais.
                                        Isso acontece porque o inglês evolui rápido e as palavras vão ganhando novos sentidos conforme as pessoas passam a usá-las em novas situações.</Text>
                                    <Text style={style.mensagemInput}>
                                        Muita gente se pergunta por que palavras como “though”, “through”, “tough” e “thought” são tão diferentes entre si.
                                        Isso acontece porque a escrita do inglês foi padronizada antes das mudanças na pronúncia.
                                        Ou seja: as palavras mudaram de som ao longo dos séculos, mas a grafia ficou quase igual.
                                        Por isso vemos combinações estranhas como ough, que podem ter 6 ou mais sons diferentes, dependendo da palavra.
                                        Esse é um dos motivos pelos quais aprender inglês exige prática: a leitura muitas vezes não revela a pronúncia correta.
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>

                </ScrollView>
                <Button title="sair" onPress={() => { router.back() }} />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
