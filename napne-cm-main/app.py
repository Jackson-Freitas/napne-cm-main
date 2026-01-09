from flask import Flask 
from flask import render_template
from flask import request
import mysql.connector


app = Flask(__name__)


def ConexaoBD():

    cnx=mysql.connector.connect(user="root",
                                password="Lusca.2612005",
                                host="localhost",
                                database="napne")
    return cnx

@app.route("/")
def inicial():
    conexao = ConexaoBD()
    
    cursor = conexao.cursor(dictionary=True)
    
    sql = ("SELECT id,titulo,descricao,imagem,link_externo,DATE_FORMAT(data_hora_criacao, '%d/%m/%Y %H:%i') AS data_hora_criacao FROM noticias ORDER BY data_hora_criacao DESC LIMIT 3") #DATE_FORMAT(data_hora_criacao, '%d/%m/%Y %H:%i') AS data_hora_criacao formata a data pra o formato brasileiro(dia,mes e ano).Já o ORDER BY data_hora_criacao DESC ordena as notícias de forma descrescente em relação a data e hora(se o cards de notícia foram cadastrados no mesmo dia,são considerados as horas mais recentes de cadastro pra menos recente na exibição dos cards e se foram cadastrados em dias diferentes,considera a data mais recente pra menos recente)    
    cursor.execute(sql)

    informacoes = cursor.fetchall()
   
    return render_template("index.html",tododicionario=informacoes)


@app.route("/<id>")
def noticia_individual(id):
    conexao = ConexaoBD()
    
    cursor = conexao.cursor(dictionary=True)
    
    sql = ("SELECT titulo,descricao,imagem FROM noticias where id = %s")

    tupla = (id,)
    
    cursor.execute(sql,tupla)

    informacoes = cursor.fetchone()

    return render_template("noticia_individual.html",informacoes_noticia_individual=informacoes)

@app.route("/noticias_todas")
def noticias_todas():
    conexao = ConexaoBD()
    
    cursor = conexao.cursor(dictionary=True)
    
    sql = ("SELECT id,titulo,descricao,imagem,link_externo,DATE_FORMAT(data_hora_criacao, '%d/%m/%Y %H:%i') AS data_hora_criacao FROM noticias ORDER BY data_hora_criacao DESC") #DATE_FORMAT(data_hora_criacao, '%d/%m/%Y %H:%i') AS data_hora_criacao formata a data pra o formato brasileiro(dia,mes e ano).Já o ORDER BY data_hora_criacao DESC ordena as notícias de forma descrescente em relação a data e hora(se o cards de notícia foram cadastrados no mesmo dia,são considerados as horas mais recentes de cadastro pra menos recente na exibição dos cards e se foram cadastrados em dias diferentes,considera a data mais recente pra menos recente)    
    cursor.execute(sql)

    informacoes = cursor.fetchall()
   
    return render_template("noticias_todas.html",tododicionario=informacoes)

    

    
@app.route("/formulario")
def Formulario():
    return render_template("formulario.html")


@app.route("/enviar",methods=["POST"])
def Enviar():
    titulo = request.form["titulo"]
    descricao = request.form["descricao"]
    imagem = request.files["arq"]
    link_externo = request.form["noticia_externa"]
    
    nome_extensao_arquivo = imagem.filename

    caminho = f'static/img/imgs_noticias/{nome_extensao_arquivo}'
    imagem.save(caminho)

    conexao = ConexaoBD()

    cursor = conexao.cursor()

    sql="INSERT INTO noticias (titulo,descricao,imagem,link_externo,data_hora_criacao) VALUES(%s,%s,%s,%s,NOW())" #o NOW() insere automaticamente a data e hora no bd na hora que o usuário clica em cadastrar no formulário,pois é nesse momento que a função Enviar() é ativada
    
    tupla=(titulo,descricao,caminho,link_externo) #Não precisa colocar data_hora_criacao,pois já está adicionando automaticamente em no mysql,aqui só colocamos os valores coletados no formulário pra susbtituir os "%s"

    cursor.execute(sql,tupla)

    conexao.commit()

    cursor.close()

    conexao.close() 

    return render_template("sucesso.html")
   

if __name__ == "__main__":
    app.run(debug=True)


