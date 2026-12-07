🎫 Sistema de Gerenciamento de Tiquetes

<p align="center">
<img src="https://img.shields.io/badge/Projeto-Sistema%20de%20Tiquetes-blue?style=for-the-badge" />
<img src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge" />
</p>

📌 Sobre o projeto

O Sistema de Gerenciamento de Tiquetes é uma aplicação desenvolvida com HTML, CSS e JavaScript, cujo objetivo é facilitar a abertura, o gerenciamento e o acompanhamento de solicitações de suporte técnico.

A aplicação possui dois tipos de usuários: usuário comum e técnico, cada um com permissões específicas dentro do sistema.

Os dados são armazenados e gerenciados por meio da API MockAPI.io, utilizada como banco de dados simulado durante o desenvolvimento do projeto.

👥 Tipos de usuários
👤 Usuário comum (user)

Responsável por abrir solicitações e acompanhar o atendimento dos seus problemas.

Permissões:

➕ Criar novos tiquetes.
🔎 Visualizar seus tiquetes.
✏️ Editar tiquetes criados por ele.
🗑️ Remover tiquetes.
💬 Conversar com o técnico por meio de mensagens.
🧑‍💻 Técnico (technician)

Responsável por visualizar as solicitações e prestar suporte aos usuários.

Permissões:

📋 Visualizar os tiquetes.
💬 Responder aos tiquetes enviados pelos usuários.
🤝 Interagir com os usuários por meio das respostas.
🛠️ Tecnologias utilizadas
Tecnologia	Finalidade
🌐 HTML5	Estrutura da aplicação.
🎨 CSS3	Estilização e organização visual.
⚙️ JavaScript	Funcionalidades e comunicação com a API.
🔗 MockAPI.io	Armazenamento e gerenciamento dos dados.
🗂️ Tema e campos

O recurso utilizado no MockAPI.io armazena os dados referentes aos tiquetes, respostas e notificações.

Os registros são diferenciados pelo campo type, que determina a finalidade de cada informação armazenada.

📑 Tabela de campos
Nome	Tipo	Opções / Descrição
🆔 id	String	Identificador único do registro.
📝 title	String	Título do tiquete.
📄 description	String	Descrição do problema informado pelo usuário.
🔖 type	String	new_ticket, answer ou notification.
👤 username	String	Nome do usuário ou técnico responsável pela ação.
📅 date	String	Data e horário do registro.
🛡️ role	String	user ou technician.
🔗 ticket_id	String	Identificador do tiquete ao qual o registro pertence.
💬 answer	String	Conteúdo da resposta enviada pelo técnico.
🔔 tag	String	read (notificação marcada como lida).
🔍 Tipos de registro

O campo type determina qual é a finalidade de cada registro armazenado na API.

Tipo	Significado
🎫 new_ticket	Representa a criação de um novo tiquete.
💬 answer	Representa uma resposta enviada pelo técnico.
🔔 notification	Representa uma notificação relacionada a um tiquete.
📌 Exemplos de registros

🎫 1. Criação de um tiquete

json
{
  "id": "1",
  "title": "teste",
  "description": "12121",
  "type": "new_ticket",
  "username": "João",
  "date": "04/12/2026, 19:26:50",
  "role": "user",
  "ticket_id": "1"
}


💬 2. Resposta de um técnico

json
{
  "id": "2",
  "type": "answer",
  "username": "Técnico",
  "answer": "Não entendi",
  "ticket_id": "1",
  "date": "04/12/2026, 19:30:22",
  "role": "technician"
}


🔔 3. Notificação

json
{
  "id": "3",
  "type": "notification",
  "username": "Técnico",
  "date": "04/12/2026, 19:30:22",
  "role": "technician",
  "title": "teste",
  "ticket_id": "1",
  "tag": "read"
}

🔗 Organização dos dados

Todos os registros são armazenados no mesmo recurso da API MockAPI.io.

A relação entre tiquetes, mensagens e notificações é estabelecida por meio do campo ticket_id.

Dessa forma:

🎫 O id identifica individualmente cada registro.
🔗 O ticket_id identifica o tiquete relacionado.
💬 As respostas são associadas ao tiquete correspondente.
🔔 As notificações também são vinculadas ao tiquete correspondente.
⚠️ Observações
📌 Os campos podem variar conforme o tipo de registro armazenado.
🎫 Um registro new_ticket representa a abertura de uma solicitação.
💬 Um registro answer representa uma mensagem enviada pelo técnico.
🔔 Um registro notification representa uma notificação relacionada ao tiquete.
🗄️ A API MockAPI.io é utilizada como armazenamento simulado para fins acadêmicos.

<p align="center">
💙 <strong>Projeto desenvolvido para fins educacionais.</strong>
<br />
🚀 Em constante desenvolvimento!
</p>