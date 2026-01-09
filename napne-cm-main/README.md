# napne-cm
## Sobre
Site informativo do NAPNE do IFRN campus Ceará-Mirim

## Objetivos e requisitos
### Módulos:
- 

## Aprendizagem esperada
- Desenvolvimento Web
    - FrontEnd
    - BackEnd
- Programação Orientada a Objetos
- Projeto de Banco de Dados
- Gerenciamento de Banco de Dados
### Tecnologias Utilizadas:
- Repositório
  - GitHub
  - GitHub Desktop
- Desenvolvimento
  - Python3
  - HTML/CSS/JavaScript
  - VSCode
- Comunicação
  - WhatsApp
- Modelagem
  - MySQL Workbench
  - Lucidchart

## Procedimento Padrão de Trabalho
### Antes de desenvolver:
No GitHub Desktop...

1. Clonar repositório (caso não tenha clonado)
2. Verificar se a branch de trabalho é a correta
3. Dar um **fetch** na branch para deixar os arquivos localmente atualizados

No VSCode...

4. Abrir a pasta do repositório local
5. Abrir arquivo **napne.conf.example** salvar como **napne.conf**. Em **napne.conf** alterar usuário e senha do banco de dados local.<br>
(Atenção, não alterar arquivo **napne.conf.example**) 

No MySQL Workbench...

6. Restaurar banco **napne** (de bd/napne.sql)
```
- Database/Connect to Database
- Server/Data Import
- Marcar a opção Import from Self-Contained File
```

No terminal do VSCode...<br>
(Atenção: Se utilizar Windows, alterar o terminal do VSCode para Command Prompt - cmd)

7. Criar ambiente virtual **.venv** no diretório raiz do repositório
```
python3 -m venv .venv
```
8. Ativar ambiente virtual
```
.venv/Scripts/activate.bat (cmd windows)

source .venv/bin/active (linux)
```
9. Atualizar pacotes necessários para o projeto
```
pip3 install -r requirements.txt
```

### No momento do desenvolvimento:
No terminal do VSCode...

10. Executar o Flask
```
flask run
```

No repositório local...

11. Realizar tarefas que devem ser desenvolvidas

### Após desenvolver:

No terminal do VSCode...

12. Se houver instalação de novos pacotes através do PIP, executar
```
pip freeze > requirements.txt
```

No MySQL Workbench...

13. Realizar backup do banco **napne** (para bd/napne.sql)
```
- Database/Connect to Database
- Server/Data Export
- Marcar a opção Export from Self-Contained File
```

## Contribuições e Créditos
### Docentes
- Gilbran Andrade (@gilbran-ifrn), 2024-?: Orientação sobre levantamento de requisitos, projeto de software e implementação

### Discentes
- Giovanna
- Jackson
- Maria Eduarda

## Relatório de Progresso
https://sites.google.com/escolar.ifrn.edu.br/projeto-XXX

## Status do Projeto
- [X] Levantamento de Requisitos
- [X] Projeto de Software
- [ ] Implementação
- [ ] Testes
