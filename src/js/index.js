document.addEventListener("DOMContentLoaded",function(){
    //querySelector busca pela class
const formulario = document.querySelector(".form-group");
const descricaoInput = document.getElementById("description");
formulario.addEventListener("submit",async function (evento){
    evento.preventDefault(); //Evita recarregamento da página
    const descricao = descricaoInput.value.trim();
   if (!descricao){
    return;
   }

   try {
    const resposta = await fetch("https://montreal369.app.n8n.cloud/webhook-test/fundo-magico",{
        method: "POST",
        headers:{
            "content-Type": "application/json"
        },
        body: JSON.stringify({descricao})

    });

    const dados = await resposta.json();

    codigoHTML.textContent = dados.html || "";
    codigocss.textContent = dados.css || "";

    console.log(resposta);

   } catch (error) {
        console.error("Segue erro: ",error);
   } finally{
    mostrarCarregadmento(false);
   }
   
});

function mostrarCarregadmento(estaCarregando){
    const botaoEnviar = document.getElementById("generate-btn");
        if(estaCarregando){
            botaoEnviar.textContent = "Carregando background..."; }
            else{
                botaoEnviar.textContent = "Gerar background Mágico!"
            };
             
        

};


});