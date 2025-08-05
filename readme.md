# **Bullmq**

# Para que serve o projeto
 - O principal objetivo desse projeto foi absorver os conhecimentos quanto ao uso da biblioteca bullmq. 
 - Consiste em uma simples aplicação que simula o envio de emails, a gestão das requisições é feita com o bullmq. 

# O bullmq e o redis
 - O bullmq é uma ferramenta que auxilia no gerenciamento de tarefas com redis. Suponha que seja necessário esperar a resposta no usuário e ao mesmo tempo continuar a execução normal do programa. O bullmq pode ser usado para criar a tarefa que vai esperar a resposta do usuário e esperar resposta. Ele dispensa a necessídade de um programa que ficaria encarregado de ouvir alguma resposta e ocasionando o travamento da operação.

 - O redis é como um banco de dados volátil alocado na memória ram do computador, util para operações que dependem de respostas muito rápidas. Ele cria filas que esperam um arquivo (worker) executar suas operações.

 - O bullmq também pode ser usado como gerenciador de listas no redis. Ele pode executar uma requisição de alguma fila por vez, podendo receber diversos parametros como delay e assincronicidade programada.

# Baixar o Radis
 - É necessário a instalação do redis na maquina para testar esse projeto.
 - Acompanhar instalação em https://redis.io/kb/doc/1hcec8xg9w/how-can-i-install-redis-on-docker


# Como Rodar
 - Inicie instalando as dependencias com
    - npm install
 - Crie um dotent com as seguintes váriaveis
    - _REDIS_HOST_ = ip_servidor_redis
    - _REDIS_PORT_ = 6379
    - _REDIS_PASSWORD_ = sua_senha_redis 
    (caso não haja, deixar vazio)
 - Iniciar servidor
    - _npm run emailBullmq_
 - Abra o navegador e cole onde o servidor está rodando. Adicione os parâmetros to e subject na url. Exemplo: 

   **_localhost:3000/send-email/email@gmail.com/Olá_** 
   - gora é só observar o console onde a aplicação está sendo executada

;)