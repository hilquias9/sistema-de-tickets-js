<div align="center">

# 🎫 Sistema de Gerenciamento de Tiquetes

**Abra, acompanhe e resolva solicitações de suporte técnico de forma simples e organizada.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MockAPI](https://img.shields.io/badge/MockAPI.io-5C6BC0?style=for-the-badge&logo=icloud&logoColor=white)

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Tipos de usuários](#-tipos-de-usuários)
- [Tecnologias](#-tecnologias-utilizadas)
- [Estrutura dos dados](#-estrutura-dos-dados)
- [Exemplos de registros](#-exemplos-de-registros)
- [Como executar](#-como-executar)
- [Observações](#-observações)

---

## 📖 Sobre o projeto

O **Sistema de Gerenciamento de Tiquetes** é uma aplicação web desenvolvida com **HTML, CSS e JavaScript** que permite a **abertura, o gerenciamento e o acompanhamento** de solicitações de suporte técnico.

A aplicação possui **dois perfis de acesso**, cada um com permissões específicas, e utiliza a API **MockAPI.io** como banco de dados simulado para o desenvolvimento do projeto.

---

## 👥 Tipos de usuários

<table>
<tr>
<td width="50%" valign="top">

### 🙋 Usuário comum (`user`)

- ✅ Criar novos tiquetes
- ✅ Visualizar seus tiquetes
- ✅ Editar tiquetes criados por ele
- ✅ Remover tiquetes
- ✅ Conversar com o técnico responsável por meio de respostas

</td>
<td width="50%" valign="top">

### 🛠️ Técnico (`technician`)

Responsável pelo atendimento das solicitações. Atualmente pode:

- ✅ Visualizar os tiquetes
- ✅ Responder aos tiquetes enviados pelos usuários
- ✅ Interagir com os usuários por meio das respostas

</td>
</tr>
</table>

---

## 🧰 Tecnologias utilizadas

| Tecnologia | Função no projeto |
| :--- | :--- |
| **HTML5** | Estrutura da aplicação |
| **CSS3** | Estilização e organização visual |
| **JavaScript** | Funcionalidades e comunicação com a API |
| **MockAPI.io** | API para armazenar e consultar os dados |

---

## 🗄️ Estrutura dos dados

O recurso do MockAPI.io armazena **tiquetes, respostas e notificações** no mesmo lugar. Os registros são diferenciados pelo campo `type`, que define o tipo de informação armazenada.

### Campos do recurso

| Campo | Tipo | Descrição |
| :--- | :---: | :--- |
| `id` | `String` | Identificador único do registro, gerado pelo MockAPI |
| `title` | `String` | Título do tiquete |
| `description` | `String` | Descrição do problema informado pelo usuário |
| `type` | `String` | `new_ticket`, `answer` ou `notification` |
| `username` | `String` | Nome do usuário ou técnico responsável pela ação |
| `date` | `String` | Data e horário do registro |
| `role` | `String` | `user` ou `technician` |
| `ticket_id` | `String` | Identificador do tiquete ao qual o registro pertence |
| `answer` | `String` | Conteúdo da resposta enviada pelo técnico |
| `tag` | `String` | `read` (identifica uma notificação marcada como lida) |

### Tipos de registro

| Tipo | Finalidade | Campos principais |
| :--- | :--- | :--- |
| 🆕 `new_ticket` | Criação de um novo tiquete | `title`, `description` |
| 💬 `answer` | Resposta enviada pelo técnico ao usuário | `answer` |
| 🔔 `notification` | Notificação relacionada a um tiquete | `tag` |

### Como os registros se relacionam

Todos os registros ficam no mesmo recurso. O campo `id` identifica cada registro individualmente, enquanto o `ticket_id` liga respostas e notificações ao seu tiquete.

```mermaid
flowchart LR
    T["🆕 new_ticket<br/>ticket_id: 1"]
    A["💬 answer<br/>ticket_id: 1"]
    N["🔔 notification<br/>ticket_id: 1"]
    T --- A
    T --- N
```

---

## 🧪 Exemplos de registros

<details>
<summary><b>🆕 Tiquete (<code>new_ticket</code>)</b></summary>

```json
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
```

</details>

<details>
<summary><b>💬 Resposta de um técnico (<code>answer</code>)</b></summary>

```json
{
  "id": "2",
  "type": "answer",
  "username": "Técnico",
  "answer": "Não entendi",
  "ticket_id": "1",
  "date": "04/12/2026, 19:30:22",
  "role": "technician"
}
```

</details>

<details>
<summary><b>🔔 Notificação (<code>notification</code>)</b></summary>

```json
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
```

</details>

---

## 🚀 Como executar

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git

# 2. Entre na pasta do projeto
cd NOME-DO-REPOSITORIO

# 3. Abra o arquivo index.html no navegador
```

> 💡 Configure no código a URL do seu recurso no **MockAPI.io** para que a aplicação consiga salvar e consultar os dados.

---

## 📝 Observações

- Os campos podem variar conforme o tipo de registro armazenado.
- `new_ticket` representa a abertura de uma solicitação.
- `answer` representa uma mensagem enviada pelo técnico.
- `notification` representa uma notificação relacionada ao tiquete.
- O MockAPI.io é utilizado como armazenamento simulado, **para fins acadêmicos**.

---

<div align="center">

Feito com 💙 para fins acadêmicos

</div>