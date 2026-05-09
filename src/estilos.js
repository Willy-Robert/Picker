import { StyleSheet } from 'react-native';

const AZUL_FUNDO  = '#b8dff0';
const AZUL_TITULO = '#2196b5';
const VERDE_BOTAO = '#4CAF50';
const BRANCO      = '#ffffff';
const CINZA_TEXTO = '#2d3a4a';

const estilos = StyleSheet.create({


  tela: {
    flex: 1,
    backgroundColor: AZUL_FUNDO,
    alignItems: 'center',
  },


  wrapper: {
    width: 300,
    maxWidth: 300,
    flex: 1,
  },


  cabecalho: {
    backgroundColor: AZUL_FUNDO,
    paddingTop: 48,
    paddingBottom: 16,
    alignItems: 'center',
    gap: 10,
  },
  cabecalhoIcone: {
    width: 68,
    height: 68,
    backgroundColor: BRANCO,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 5,
  },
  cabecalhoEmoji: {
    fontSize: 34,
  },
  cabecalhoTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: AZUL_TITULO,
    letterSpacing: 0.3,
  },


  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  card: {
    backgroundColor: BRANCO,
    borderRadius: 16,
    padding: 18,
    gap: 12,
    shadowColor: '#0078b4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  tituloConteudo: {
    fontSize: 16,
    fontWeight: '700',
    color: CINZA_TEXTO,
    textAlign: 'center',
  },
  inputNome: {
    width: '100%',
    height: 44,
    borderWidth: 1.5,
    borderColor: '#d0e8f5',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontSize: 14,
    color: CINZA_TEXTO,
    backgroundColor: '#f7fbfe',
  },
  textoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CINZA_TEXTO,
    textAlign: 'center',
  },
  pickerContainer: {
    width: '100%',
    height: 44,
    borderWidth: 1.5,
    borderColor: '#d0e8f5',
    borderRadius: 8,
    backgroundColor: '#f7fbfe',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  picker: {
    width: '100%',
    height: 44,
    color: CINZA_TEXTO,
    fontSize: 14,
  },
  botao: {
    backgroundColor: VERDE_BOTAO,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: VERDE_BOTAO,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  textoBotao: {
    color: BRANCO,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  textoResultado: {
    fontSize: 13,
    color: '#2d7a3a',
    textAlign: 'center',
    fontWeight: '600',
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    padding: 8,
  },
  textoErro: {
    color: '#c0392b',
    backgroundColor: '#fdecea',
  },


  rodape: {
    backgroundColor: AZUL_FUNDO,
    paddingBottom: 28,
    paddingTop: 12,
    alignItems: 'center',
    gap: 4,
  },
  rodapeLinha: {
    width: 60,
    height: 2,
    backgroundColor: 'rgba(33,150,181,0.3)',
    borderRadius: 2,
    marginBottom: 6,
  },
  rodapeTexto: {
    fontSize: 11,
    color: '#5a9ab5',
    fontWeight: '600',
  },
  rodapeVersao: {
    fontSize: 10,
    color: '#7abcd4',
  },
});

export default estilos;