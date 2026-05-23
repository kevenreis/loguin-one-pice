

// inputs armazenados

let nome=document.getElementById("nome");
let senha=document.querySelector(".senha");


// função de click no butão para validar meus dados

function verificar(){

    // pegando os dados nos inputs
    let fildNome=nome.value;
   let fildSenha=senha.value;

      let wrapperNome=document.getElementById('container');
    let wrapperSenha=document.getElementById('container');





   //  aqui começa minhas validação com switch case

   switch(fildNome.length){

      case 0:


            // localizando minha class="outnome" na span e adicionando uma menagem informátiva de validação
      
    wrapperNome.querySelector('.outnome').classList.add('erro');
     wrapperNome.querySelector('.outnome').innerText='Campo vazio!';
         
      
    

      break;

         case 1:  wrapperNome.querySelector('.outnome').classList.add('erro');
     wrapperNome.querySelector('.outnome').innerText='Campo inválido!';

      break;

         case 2:  wrapperNome.querySelector('.outnome').classList.add('erro');
     wrapperNome.querySelector('.outnome').innerText='Campo inválido!'; 

      break;
      

      default:

            wrapperNome.querySelector('.outnome').classList.add('sucesso');
     wrapperNome.querySelector('.outnome').innerText='Dados confirmados';

   }



   switch(fildSenha.length){

      case 0:

      wrapperSenha.querySelector('.outsenha').classList.add('erro');
      wrapperSenha.querySelector('.outsenha').innerText="senha inválida";
      
      break;

   

      case 1:

      wrapperSenha.querySelector('.outsenha').classList.add('erro');
      wrapperSenha.querySelector('.outsenha').innerText="senha inválida";
      
      break;


      case 2:

      wrapperSenha.querySelector('.outsenha').classList.add('erro');
      wrapperSenha.querySelector('.outsenha').innerText="senha inválida";
      
      break;

     

      default:

     

      wrapperSenha.querySelector('.outsenha').classList.add('sucesso');
      wrapperSenha.querySelector('.outsenha').innerText="Senha válida com sucesso";  



      window.location.href=" https://www.crunchyroll.com/pt-br/series/GRMG8ZQZR/one-piece";




}






}








// codigo original

//    // pegando os dados nos inputs
//    let fildNome=nome.value;
//    let fildSenha=senha.value;

//       // pegando meu span com a class="" pra adicionar minha mensagem de validação

//    let wrapperNome=document.getElementById('container');
//    let wrapperSenha=document.getElementById('container');


//    // condição true(if) ou false(else) com operador lógico &&


//    if(fildNome.length>3){



//       // localizando minha class="outnome" na span e adicionando uma menagem informátiva de validação
      
//       wrapperNome.querySelector('.outnome').classList.add('sucesso');
//       wrapperNome.querySelector('.outnome').innerText='Dados confirmados';


       


//    }else{

//       wrapperNome.querySelector('.outnome').classList.add('erro');
//        wrapperNome.querySelector('.outnome').innerText="campo inválido!";

    

// }



// if(fildSenha.length>6){

//      wrapperSenha.querySelector('.outsenha').classList.add('sucesso');
//       wrapperSenha.querySelector('.outsenha').innerText='Dados confirmados';

// }

// else{
//    wrapperSenha.querySelector('.outsenha').classList.add('erro');
//    wrapperSenha.querySelector('.outsenha').innerText='Dados inválidos';
// }

// }










      //  setTimeout(()=>{

      //       pequeno atraso ao validar os dados

      //  },2000);


//     let nome=document.getElementById("nome").value;
//     let senha=document.querySelector(".senha").value;

//     if(nome=="keven" && senha==141020){

//        document.querySelector('.teste').innerHTML="sucesso";
  
//         // window.location.href = 'https://www.google.com.br/';

//         window.location.replace("historia.html");

//     }else{
//         alert('Usuário ou senha incorretos')
//     }







        
            

        
            

        
