import mysql.connector

from utils.helpers import leituraConfBD

# Desc: Conexão com o banco de dados
# Entrada: Null
# Saída: Conexão do banco de dados
def conexaoBD():
    databd = leituraConfBD()

    cnx = mysql.connector.connect(user=databd['user'],
                                password=databd['pass'],
                                host=databd['host'],
                                database=databd['database'])
    return cnx
