import json

# Desc: Leitura do arquivo enapne.conf
# Entrada: Null
# Saída: Objeto JSON com as credenciais para acesso ao banco de dados
def leituraConfBD():
    try:
        with open('enapne.conf', 'r') as dadosbd: 
            # Lendo de um aquivo json 
            objetoJson = json.load(dadosbd)
            
        return (objetoJson)
    except Exception:
        print('Arquivo não existe')