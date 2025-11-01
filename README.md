# Decodificador
Codificador de mensagens 
# Codificador AES-256

## 🛡️ Descrição do Projeto

O **Codificador AES-256** é uma ferramenta web simples e poderosa para criptografar e descriptografar mensagens e arquivos usando o algoritmo de criptografia **AES-256**, um padrão de segurança de nível militar.

O projeto foi desenvolvido com foco em **segurança**, **usabilidade** e **responsividade**, garantindo que a proteção de dados seja acessível em qualquer dispositivo (desktop ou mobile).

## ✨ Funcionalidades Principais

*   **Criptografia AES-256**: Utiliza o padrão avançado de criptografia para garantir a máxima segurança dos dados.
*   **Codificação/Decodificação de Texto**: Permite criptografar mensagens de texto para compartilhamento seguro.
    *   **Compartilhamento via WhatsApp**: Botão dedicado para enviar a mensagem codificada diretamente pelo WhatsApp.
    *   **Decodificação por Copia e Cola**: Permite decodificar mensagens de texto recebidas (por WhatsApp ou outro meio) colando o conteúdo diretamente no campo.
*   **Codificação/Decodificação de Arquivos**: Permite criptografar e descriptografar qualquer tipo de arquivo (imagens, documentos, etc.).
*   **Design Responsivo**: Interface moderna e adaptável a telas de desktop e dispositivos móveis.

## 🛠️ Tecnologias Utilizadas

O projeto é um **aplicativo web estático** (Single Page Application - SPA), o que significa que ele é executado inteiramente no navegador do usuário, sem a necessidade de um servidor backend.

*   **HTML5**: Estrutura da aplicação.
*   **CSS3**: Estilização moderna e responsividade.
*   **JavaScript (ES6+)**: Lógica de interface e manipulação de dados.
*   **CryptoJS**: Biblioteca JavaScript para implementação do algoritmo AES-256.

## 🚀 Como Usar

### 1. Codificar Texto

1.  Acesse a aba **Codificar**.
2.  Selecione a opção **Texto**.
3.  Digite sua mensagem e uma **senha secreta**.
4.  Clique em **Codificar**.
5.  O texto codificado aparecerá na tela. Use o botão **WhatsApp** para compartilhar ou **Copiar** para a área de transferência.

### 2. Decodificar Texto (Copia e Cola)

1.  Acesse a aba **Decodificar**.
2.  Selecione a opção **Texto (Copia e Cola)**.
3.  Cole a mensagem codificada no campo de texto.
4.  Digite a **senha secreta** usada para codificar a mensagem.
5.  Clique em **Decodificar**.
6.  A mensagem original aparecerá na tela.

### 3. Codificar Arquivo

1.  Acesse a aba **Codificar**.
2.  Selecione a opção **Arquivo**.
3.  Selecione o arquivo e digite uma **senha secreta**.
4.  Clique em **Codificar**.
5.  O download do arquivo criptografado (com a extensão `.codificado`) será iniciado.

### 4. Decodificar Arquivo

1.  Acesse a aba **Decodificar**.
2.  Selecione a opção **Arquivo (Upload)**.
3.  Selecione o arquivo `.codificado` e digite a **senha secreta**.
4.  Clique em **Decodificar**.
5.  O download do arquivo original será iniciado.

## 🌐 Implantação Online (Hospedagem Gratuita)

Por ser um projeto estático, a implantação é extremamente simples e pode ser feita gratuitamente em diversos serviços.

**Recomendamos:**

1.  **Netlify**: A maneira mais fácil. Conecte seu repositório Git (GitHub, GitLab) e o Netlify faz o *deploy* automaticamente.
2.  **GitHub Pages**: Ideal se você já usa o GitHub. Basta configurar a *branch* principal nas configurações do repositório.
3.  **Vercel**: Ótima opção para performance e simplicidade.

Basta fazer o upload de todos os arquivos (`index.html`, `style.css`, `script.js`, `index_landing.html`, `style_landing.css`) para o serviço de hospedagem escolhido.

## 📁 Estrutura de Arquivos

```
/
├── index.html          <-- Aplicativo Principal (Codificador/Decodificador)
├── style.css           <-- Estilo do Aplicativo Principal
├── script.js           <-- Lógica do Aplicativo Principal
├── index_landing.html  <-- Página de Apresentação (Landing Page)
└── style_landing.css   <-- Estilo da Landing Page
└── README.md           <-- Este arquivo
```

---

*Desenvolvido com o objetivo de fornecer uma ferramenta de criptografia simples e segura.*
