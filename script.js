document.addEventListener('DOMContentLoaded', () => {

    // --- SELETORES DE ELEMENTOS ---
    const encodeButton = document.getElementById('encode-button');
    const decodeButton = document.getElementById('decode-button');
    const statusMessage = document.getElementById('status-message');
    
    // Elementos de Codificação
    const encodedTextArea = document.getElementById('encoded-text-area');
    const encodedTextOutput = document.getElementById('encoded-text-output');
    const copyEncodedButton = document.getElementById('copy-encoded-button');
    const whatsappEncodedButton = document.getElementById('whatsapp-encoded-button');

    // Elementos de Decodificação
    const decodedTextArea = document.getElementById('decoded-text-area');
    const decodedTextOutput = document.getElementById('decoded-text-output');
    const copyDecodedButton = document.getElementById('copy-decoded-button');
    const whatsappDecodedButton = document.getElementById('whatsapp-decoded-button');
    
    // Novos elementos de Decodificação
    const decodeTypeRadios = document.querySelectorAll('input[name="decode-type"]');
    const textDecodeInputArea = document.getElementById('text-decode-input-area');
    const fileDecodeInputArea = document.getElementById('file-decode-input-area');
    const textToDecodeInput = document.getElementById('text-to-decode-input');

    // --- LÓGICA DA INTERFACE ---
    window.showTab = (tabName, event) => {
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');
        
        // Adiciona a classe 'active' ao botão clicado
        if (event && event.currentTarget) {
            event.currentTarget.classList.add('active');
        } else {
            // Fallback para garantir que o botão correto seja ativado
            const targetButton = document.querySelector(`.tab-button[onclick*="'${tabName}'"]`);
            if (targetButton) {
                targetButton.classList.add('active');
            }
        }

        encodedTextArea.style.display = 'none'; // Esconde a área de texto codificado
        decodedTextArea.style.display = 'none'; // Esconde a área de texto decodificado
        statusMessage.textContent = ''; // Limpa status
        
        // Garante que a aba de decodificação comece com a opção de texto ativa
        if (tabName === 'decode') {
            textDecodeInputArea.style.display = 'block';
            fileDecodeInputArea.style.display = 'none';
            document.getElementById('decode-type-text').checked = true;
        }
    };

    // Lógica para alternar entre decodificação por texto e arquivo
    decodeTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            const isText = document.querySelector('input[name="decode-type"]:checked').value === 'text';
            textDecodeInputArea.style.display = isText ? 'block' : 'none';
            fileDecodeInputArea.style.display = isText ? 'none' : 'block';
            decodedTextArea.style.display = 'none'; // Esconde a área de texto decodificado ao trocar o tipo
        });
    });
    
    // Lógica para alternar entre codificação por texto e arquivo
    const encodeTypeRadios = document.querySelectorAll('input[name="encode-type"]');
    const textInputArea = document.getElementById('text-input-area');
    const fileInputArea = document.getElementById('file-input-area');
    encodeTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            const isText = document.querySelector('input[name="encode-type"]:checked').value === 'text';
            textInputArea.style.display = isText ? 'block' : 'none';
            fileInputArea.style.display = isText ? 'none' : 'block';
            encodedTextArea.style.display = 'none'; // Esconde a área de texto codificado ao trocar o tipo
        });
    });

    const fileToEncodeInput = document.getElementById('file-to-encode');
    const fileNameDisplay = document.getElementById('file-name-display');
    fileToEncodeInput.addEventListener('change', () => {
        fileNameDisplay.textContent = fileToEncodeInput.files.length > 0 ? `Arquivo: ${fileToEncodeInput.files[0].name}` : '';
    });

    const fileToDecodeInput = document.getElementById('file-to-decode');
    const decodeFileNameDisplay = document.getElementById('decode-file-name-display');
    fileToDecodeInput.addEventListener('change', () => {
        decodeFileNameDisplay.textContent = fileToDecodeInput.files.length > 0 ? `Arquivo: ${fileToDecodeInput.files[0].name}` : '';
        decodedTextArea.style.display = 'none'; // Esconde a área de texto decodificado ao selecionar novo arquivo
    });
    
    // --- FUNÇÕES AUXILIARES ---
    const showStatus = (message, isError = false) => {
        statusMessage.textContent = message;
        statusMessage.style.color = isError ? 'rgb(220, 53, 69)' : 'rgb(13, 110, 253)';
    };

    const triggerDownload = (filename, dataUrl) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const copyToClipboard = (textAreaElement, successMessage) => {
        textAreaElement.select();
        // Usa a API moderna Clipboard se disponível
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(textAreaElement.value)
                .then(() => showStatus(successMessage, false))
                .catch(err => {
                    // Fallback para document.execCommand('copy')
                    document.execCommand('copy');
                    showStatus(successMessage, false);
                });
        } else {
            // Fallback para document.execCommand('copy')
            document.execCommand('copy');
            showStatus(successMessage, false);
        }
    };

    const shareOnWhatsApp = (text) => {
        const message = encodeURIComponent(`*Mensagem Criptografada/Decifrada:*\n\n${text}\n\n*Use o Codificador AES-256 para segurança!*`);
        const whatsappUrl = `https://wa.me/?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    // --- LÓGICA DE CODIFICAÇÃO ---
    encodeButton.addEventListener('click', () => {
        const password = document.getElementById('encode-password').value;
        if (!password) {
            showStatus("Erro: Por favor, insira uma senha para codificar.", true);
            return;
        }
        showStatus("Codificando, por favor aguarde...", false);
        encodedTextArea.style.display = 'none';

        const encodeType = document.querySelector('input[name="encode-type"]:checked').value;

        if (encodeType === 'text') {
            const text = document.getElementById('text-to-encode').value;
            if (!text) {
                showStatus("Erro: Por favor, insira um texto para codificar.", true);
                return;
            }
            try {
                // Lógica correta para codificação de texto
                const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(text), password).toString();
                const outputText = "text:" + encrypted;
                
                encodedTextOutput.value = outputText;
                encodedTextArea.style.display = 'block'; // Exibe a área de texto codificado
                showStatus("Texto codificado com sucesso! Use os botões abaixo para copiar ou compartilhar.", false);
            } catch (error) {
                showStatus("Erro ao codificar o texto.", true);
                console.error(error);
            }
        } else { // Codificação de Arquivo (mantém o download direto)
            const fileInput = document.getElementById('file-to-encode');
            if (fileInput.files.length === 0) {
                showStatus("Erro: Por favor, selecione um arquivo para codificar.", true);
                return;
            }
            const file = fileInput.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const dataUrl = e.target.result;
                    const encrypted = CryptoJS.AES.encrypt(dataUrl, password).toString();
                    const outputDataUrl = 'data:text/plain;charset=utf-8,' + encodeURIComponent("file:" + encrypted);
                    triggerDownload(`${file.name}.codificado`, outputDataUrl);
                    showStatus("Arquivo codificado e download iniciado!", false);
                } catch (error) {
                    showStatus("Erro ao codificar o arquivo.", true);
                    console.error(error);
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // --- LÓGICA DE DECODIFICAÇÃO ---
    decodeButton.addEventListener('click', () => {
        const password = document.getElementById('decode-password').value;
        const decodeType = document.querySelector('input[name="decode-type"]:checked').value;

        if (!password) {
            showStatus("Erro: Por favor, insira a senha para decodificar.", true);
            return;
        }
        
        showStatus("Decodificando, por favor aguarde...", false);
        decodedTextArea.style.display = 'none';

        if (decodeType === 'text') {
            const content = textToDecodeInput.value;
            if (!content) {
                showStatus("Erro: Por favor, cole o texto codificado para decodificar.", true);
                return;
            }
            
            try {
                const [type, encryptedContent] = content.split(/:(.*)/s);
                if (!type || !encryptedContent || type.trim() !== "text") {
                    throw new Error("Formato de texto codificado inválido. Certifique-se de que começa com 'text:'.");
                }

                const decryptedBytes = CryptoJS.AES.decrypt(encryptedContent, password);
                const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
                
                if (!decryptedText) throw new Error("Senha incorreta ou texto corrompido.");
                
                decodedTextOutput.value = decryptedText;
                decodedTextArea.style.display = 'block';
                showStatus("Texto decodificado com sucesso! Use os botões abaixo para copiar ou compartilhar.", false);
            } catch (error) {
                console.error("Erro na decodificação:", error);
                showStatus("Falha na decodificação. Verifique a senha e o texto.", true);
            }

        } else { // Decodificação de Arquivo
            const fileInput = document.getElementById('file-to-decode');
            if (fileInput.files.length === 0) {
                showStatus("Erro: Por favor, selecione um arquivo para decodificar.", true);
                return;
            }
            
            const file = fileInput.files[0];
            const reader = new FileReader();

            reader.onload = (e) => {
                const content = e.target.result;
                try {
                    const [type, encryptedContent] = content.split(/:(.*)/s);
                    if (!type || !encryptedContent) throw new Error("Formato de arquivo inválido.");

                    const decryptedBytes = CryptoJS.AES.decrypt(encryptedContent, password);
                    
                    if (type.trim() === "text") {
                        const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
                        if (!decryptedText) throw new Error("Senha incorreta ou arquivo corrompido.");
                        
                        decodedTextOutput.value = decryptedText;
                        decodedTextArea.style.display = 'block';
                        showStatus("Texto decodificado com sucesso! Use os botões abaixo para copiar ou compartilhar.", false);
                    } else if (type.trim() === "file") {
                        const decryptedDataUrl = decryptedBytes.toString(CryptoJS.enc.Utf8);
                        if (!decryptedDataUrl) throw new Error("Senha incorreta ou arquivo corrompido.");

                        const originalFileName = file.name.replace('.codificado', '');
                        triggerDownload(originalFileName, decryptedDataUrl);
                        showStatus("Arquivo decodificado com sucesso! Download iniciado.", false);
                    } else {
                        throw new Error("Tipo de conteúdo desconhecido no arquivo.");
                    }
                } catch (error) {
                    console.error("Erro na decodificação:", error);
                    showStatus("Falha na decodificação. Verifique a senha e o arquivo.", true);
                }
            };
            reader.readAsText(file);
        }
    });

    // --- LÓGICA DOS BOTÕES COPIAR ---
    copyEncodedButton.addEventListener('click', () => {
        copyToClipboard(encodedTextOutput, "Texto codificado copiado para a área de transferência!");
    });

    copyDecodedButton.addEventListener('click', () => {
        copyToClipboard(decodedTextOutput, "Texto decodificado copiado para a área de transferência!");
    });

    // --- LÓGICA DOS BOTÕES WHATSAPP ---
    whatsappEncodedButton.addEventListener('click', () => {
        shareOnWhatsApp(encodedTextOutput.value);
    });

    whatsappDecodedButton.addEventListener('click', () => {
        shareOnWhatsApp(decodedTextOutput.value);
    });
    
    // Inicializa a aba de decodificação com a opção de texto ativa
    textDecodeInputArea.style.display = 'block';
    fileDecodeInputArea.style.display = 'none';
    document.getElementById('decode-type-text').checked = true;
});
