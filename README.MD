                                            DOCUMENTAÇÃO DE REACT BÁSICO

--------------------------------------------------------------------------------------------------------------------
1. Configuração do Projeto

Instalação da CLI do Expo:
	Para abrir o terminal: Wir+R e coloque “cmd” , ou vá na área de pesquisa no canto esquerdo e pesquise por “cmd”.
	Para instalar a CLI do Expo Global você precisa digitar no terminal: “npm install -g expo-cli”

	Em seguida, digite “mkdir” +  [nome da pasta a ser criada] e em seguida “cd” + [o nome da pasta criada].

Perceba que foi criada a pasta e estamos dentro da mesma:\Teste.

Criação do projeto (expo init).
Agora vamos criar o projeto pelo terminal com o seguinte comando: npx create-expo-app –template.

Em seguida vamos selecionar a opção: Navigation (TypeScript) que terá o corpo do projeto e o TypeScript ativado.

E agora ele pergunta qual vai ser o nome do App: No meu caso vai ser AppTeste, mas você pode colocar o nome que quiser.

Após concluir: Digite “code .” e seu projeto iniciaram no VsCode.

No seu VsCode estará assim o projeto:

Em seguida vamos excluir as seguintes pastas: app, components, constants.
E agora vamos criar a pasta “src” e dentro dela as seguintes pastas “app” e “components”.  Em “app” vamos criar o arquivo “index.tsx”.

--------------------------------------------------------------------------------------------------------------------
E agora vamos iniciar o projeto.

Agora vamos abrir o terminal do VsCode com o seguinte comando “ctrl + J”: E digitar no terminal “npx expo start”.

Caso queira conectar no dispositivo móvel e não for com esse comando o Qr Code: “npx expo start”. Use “npx expo start –tunnel”, e assim conseguirá usar no seu dispositivo móvel.

Usando no dispositivo móvel
2. Agora vamos iniciar o projeto com os seguintes 7 componentes: View, Text, Button, TextInput, Image, ScrollView, e StyleSheet.
1. View
Para que o componente serve:
O View é o contêiner básico do React Native, semelhante a uma <div> no HTML. Ele organiza e agrupa outros componentes na tela.

Propriedade chave:
style – Permite aplicar estilização ao componente, como alinhamento, margens, cores, tamanhos etc.

2. Text
Para que o componente serve:
Exibe textos na interface, como títulos, parágrafos e mensagens. É o principal componente para conteúdo textual.

Propriedade chave:
textAlign – Define o alinhamento do texto: "left", "right", "center" ou "justify".

3. Button
Para que o componente serve:
Cria um botão simples e funcional para interações, como enviar dados ou navegar entre telas.


Propriedade chave:
onPress – Função executada quando o botão é pressionado.

4. TextInput
Para que o componente serve:
Campo de entrada de texto, usado para digitar informações como nome, e-mail, pesquisa etc.

Propriedade chave:
placeholder – Texto que aparece dentro do campo antes do usuário digitar algo.

5. Image
Para que o componente serve:
Exibe imagens locais ou da internet.


Propriedade chave:
source – Define a origem da imagem (arquivo local ou URL).


6. ScrollView
Para que o componente serve:
Permite rolagem vertical ou horizontal quando o conteúdo é maior que a tela.

Propriedade chave:
contentContainerStyle – Aplica estilo ao conteúdo interno do ScrollView .

7. StyleSheet
Para que o componente serve
Organiza e estrutura estilos em um mesmo local, deixando o código mais limpo e otimizado.
Snippet de código usado

Propriedade chave:
create() – Método que converte um objeto JavaScript em um conjunto otimizado de regras de estilo.
