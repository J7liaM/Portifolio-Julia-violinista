
/* =========================================
   PORTFÓLIO — JÚLIA MATIAS
   ENVIO DO FORMULÁRIO COM FETCH API
========================================= */

// Elementos do formulário

const formulario = document.getElementById("orcamento");
const botaoEnviar = document.getElementById("btn-enviar");
const statusEnvio = document.getElementById("status");
const mensagemSucesso = document.getElementById("mensagem-sucesso");


// Evento de envio do formulário

formulario.addEventListener("submit", async function (event) {

    // Impede o redirecionamento padrão

    event.preventDefault();

    if (botaoEnviar.disabled) {
        return;
    }


    // Limpa mensagens anteriores

    mensagemSucesso.hidden = true;
    statusEnvio.hidden = false;
    statusEnvio.classList.remove("erro");


    // Estado de carregamento

    botaoEnviar.disabled = true;
    botaoEnviar.textContent = "Enviando solicitação...";

    statusEnvio.textContent =
        "Aguarde um instante enquanto enviamos seus dados.";


    // Coleta os dados preenchidos

    const dadosFormulario = new FormData(formulario);


    try {

        // Utiliza o endpoint AJAX do FormSubmit

        const endpoint = formulario.action.replace(
            "https://formsubmit.co/",
            "https://formsubmit.co/ajax/"
        );


        // Envia os dados

        const resposta = await fetch(endpoint, {
            method: "POST",
            body: dadosFormulario,
            headers: {
                "Accept": "application/json"
            }
        });


        // Verifica a resposta do servidor

        const resultado = await resposta.json();
        // Diagnóstico da resposta do FormSubmit

         console.log("Status HTTP:", resposta.status);
         console.log("Resposta do FormSubmit:", resultado);

        if (
            !resposta.ok ||
            String(resultado.success) !== "true"
        ) {
            throw new Error("Falha no envio do formulário.");
        }


        // Limpa os campos após o envio

        formulario.reset();


        // Exibe a mensagem de sucesso

        statusEnvio.textContent =
            "Solicitação enviada com sucesso!";

        mensagemSucesso.hidden = false;

        mensagemSucesso.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    } catch (erro) {

        // Exibe uma mensagem de erro

        statusEnvio.classList.add("erro");

        statusEnvio.textContent =
            "Não foi possível confirmar o envio. " +
            "Por favor, tente novamente em alguns instantes.";

        console.error("Erro no formulário:", erro);

    } finally {

        // Restaura o botão de envio

        botaoEnviar.disabled = false;

        botaoEnviar.textContent =
            "Enviar pedido de orçamento ↗";

    }

});
