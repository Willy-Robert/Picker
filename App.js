import { useState } from "react";
import { StatusBar, Text, View, TouchableHighlight, TextInput } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import estilos from './estilos';


function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <View style={estilos.cabecalhoIcone}>
        <Text style={estilos.cabecalhoEmoji}>💬</Text>
      </View>
      <Text style={estilos.cabecalhoTitulo}>Componente Picker</Text>
    </View>
  );
}


function Rodape() {
  return (
    <View style={estilos.rodape}>
      <View style={estilos.rodapeLinha} />
      <Text style={estilos.rodapeTexto}>Componente Picker App</Text>
      <Text style={estilos.rodapeVersao}>v1.0.0 · React Native</Text>
    </View>
  );
}


function Conteudo() {
  const [nome, setNome] = useState('');
  const [linguagem, setLinguagem] = useState('Java');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);
  const [corFundo, setCorFundo] = useState('#f7fbfe');

  function corDeFoco(cor) {
    setCorFundo(cor);
  }

  function mostrarMensagem() {
    if (nome === '') {
      setMensagem("Por favor, Digite o seu nome!");
      setErro(true);
    } else {
      setMensagem(`Olá ${nome}, a sua linguagem de programação favorita é ${linguagem}`);
      setErro(false);
    }
  }

  return (
    <View style={estilos.conteudo}>
      <View style={estilos.card}>
        <Text style={estilos.tituloConteudo}>Escolha Linguagem Favorita</Text>

        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#aac8d8"
          style={[estilos.inputNome, { backgroundColor: corFundo }]}
          value={nome}
          onChangeText={setNome}
          onFocus={() => corDeFoco('orange')}
          onBlur={() => corDeFoco('#f7fbfe')}
        />

        <Text style={estilos.textoLabel}>Escolha uma linguagem:</Text>

        <View style={estilos.pickerContainer}>
          <Picker
            selectedValue={linguagem}
            style={estilos.picker}
            onValueChange={(itemValue) => setLinguagem(itemValue)}
          >
            <Picker.Item label="Java" value="Java" />
            <Picker.Item label="JavaScript" value="JavaScript" />
            <Picker.Item label="Python" value="Python" />
            <Picker.Item label="C#" value="C#" />
          </Picker>
        </View>

        <TouchableHighlight
          style={estilos.botao}
          underlayColor="#43a047"
          onPress={mostrarMensagem}
        >
          <Text style={estilos.textoBotao}>Confirmar</Text>
        </TouchableHighlight>

        {mensagem !== '' && (
          <Text style={[estilos.textoResultado, erro && estilos.textoErro]}>
            {mensagem}
          </Text>
        )}
      </View>
    </View>
  );
}


export default function App() {
  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" backgroundColor="#b8dff0" />
      <View style={estilos.wrapper}>
        <Cabecalho />
        <Conteudo />
        <Rodape />
      </View>
    </View>
  );
}