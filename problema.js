/*
  Elabora um programa para um cinema, onde o usuário possa digitar o titulo e a duração de um filme em minutos.
  Exiba o titulo do filme e converta a duração para horas e minutos.

  1. obter o nome do filme 
  2. obter a duração do filme em minutos
  3. converter a duração de minutos em horas
   3.1 fazer a divisão da duração em minutos por 60 para obter o número de horas
   3.2 arredondar a quantidade de horas para pegar so as horas cheias
   3.3 pegar o resultado da duração em minutos e remover horas cheias (horas > 60 minutos)
     Exemplo: 70 mintuos (1h e 10 minutos)
     60 minutos = 1 hora
     10 minutos
     70 / 60 = 1,16 (arredondar para baixo,) = 1
     horas = 1
     const minutos = 70 - 1 * 60 = 10
     4. exibir o nome do filme 
     5. exibir a duração do filme em horas e minutos

*/
    function algoritmo(){
    const titulo = document.getElementById('titulo').value;
    const duração = document.getElementById('duração').value;

    const horas = Math.floor(duração / 60);
    const minutos = duração - horas * 60;

    document.getElementById("tituloSaida").textContent = titulo.toUpperCase();
    document.getElementById("duraçãoSaida").textContent = horas + " hora(s) e " + minutos + " minuto(s)";
}
