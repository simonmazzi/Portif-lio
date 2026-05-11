const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos!");

    }else{

        alert("Mensagem enviada com sucesso!");

        formulario.reset();

    }
    const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function(){

    document.body.classList.toggle("light");

});

});