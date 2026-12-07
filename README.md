# sistema-de-tickets-js
Sistema de Gerenciamento de Tiquetes
Sobre o projeto
O sistema de gerenciamento de tiquetes é uma aplicação desenvolvida com HTML, CSS e JavaScript, que tem como objetivo permitir a abertura, o gerenciamento e o acompanhamento de solicitações de suporte técnico.

A aplicação possui dois tipos de usuários: usuário comum e técnico. Cada tipo possui permissões específicas dentro do sistema.

Os dados são armazenados e gerenciados por meio da API MockAPI.io, utilizada como banco de dados simulado para o desenvolvimento do projeto.

Tipos de usuários
Usuário comum (user)
O usuário comum pode:

Criar novos tiquetes.
Visualizar seus tiquetes.
Editar tiquetes criados por ele.
Remover tiquetes.
Conversar com o técnico responsável por meio de respostas.
Técnico (technician)
O técnico é responsável pelo atendimento das solicitações. Atualmente, pode:

Visualizar os tiquetes.
Responder aos tiquetes enviados pelos usuários.
Interagir com os usuários por meio das respostas.
Tecnologias utilizadas
HTML5: estrutura da aplicação.
CSS3: estilização e organização visual.
JavaScript: funcionalidades e comunicação com a API.
MockAPI.io: API utilizada para armazenar e consultar os dados.
Tema e campos
O recurso utilizado no MockAPI.io armazena os dados dos tiquetes, respostas e notificações. Os registros são diferenciados pelo campo type, que determina o tipo de informação armazenada.

A tabela abaixo apresenta os campos utilizados no recurso, seus respectivos tipos e opções.


Nome	Tipo	Opções / Descrição
id	String	Identificador único do registro, gerado pelo MockAPI.
title	String	Título do tiquete.
description	String	Descrição do problema informado pelo usuário.
type	String	new_ticket, answer ou notification.
username	String	Nome do usuário ou técnico responsável pela ação.
date	String	Data e horário do registro.
role	String	user ou technician.
ticket_id	String	Identificador do tiquete ao qual o registro pertence.
answer	String	Conteúdo da resposta enviada pelo técnico.
tag	String	read (identifica uma notificação marcada como lida).
Descrição dos tipos de registro
O campo type define qual é a finalidade de cada registro armazenado na API:

new_ticket: representa a criação de um novo tiquete. Utiliza os campos title e description para armazenar as informações da solicitação.
answer: representa uma resposta enviada pelo técnico ao usuário. Utiliza o campo answer para armazenar o conteúdo da mensagem.
notification: representa uma notificação relacionada a um tiquete. Pode utilizar o campo tag para indicar o estado da notificação.
Exemplo de registro de um tiquete
```json { "id": "1", "title": "teste", "description": "12121", "type": "new_ticket", "username": "João", "date": "04/12/2026, 19:26:50", "role": "user", "ticket_id": "1" } ```

Exemplo de resposta de um técnico
```json { "id": "2", "type": "answer", "username": "Técnico", "answer": "Não entendi", "ticket_id": "1", "date": "04/12/2026, 19:30:22", "role": "technician" } ```

Exemplo de notificação
```json { "id": "3", "type": "notification", "username": "Técnico", "date": "04/12/2026, 19:30:22", "role": "technician", "title": "teste", "ticket_id": "1", "tag": "read" } ```

Organização dos dados
Todos os registros são armazenados no mesmo recurso da API MockAPI.io.

A relação entre as mensagens, notificações e tiquetes é estabelecida pelo campo ticket_id. Dessa forma, é possível identificar quais respostas e notificações pertencem a cada tiquete.

O campo id identifica individualmente cada registro, enquanto o campo ticket_id identifica o tiquete relacionado.

Observações
Os campos podem variar conforme o tipo de registro armazenado.
Um registro do tipo new_ticket representa a abertura de uma solicitação.
Um registro do tipo answer representa uma mensagem enviada pelo técnico.
Um registro do tipo notification representa uma notificação relacionada ao tiquete.
A API MockAPI.io é utilizada como armazenamento simulado para fins acadêmicos.