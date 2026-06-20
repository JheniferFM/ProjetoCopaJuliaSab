<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projeto Copa do Mundo - Júlia</title>
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background-color: #f0f4f8;
            color: #333;
            padding: 20px;
        }

        header {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #009c3b, #002776);
            color: white;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }

        .container-bandeiras {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 20px;
            max-width: 1200px;
            margin: 0 auto;
        }

        .cartao-bandeira {
            background-color: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .cartao-bandeira:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .cartao-bandeira img {
            width: 100%;
            height: 100px;
            object-fit: cover;
            border-bottom: 1px solid #eee;
            cursor: pointer;
        }

        .cartao-bandeira p {
            padding: 10px;
            font-weight: bold;
            font-size: 0.9rem;
            color: #444;
        }

        footer {
            text-align: center;
            margin-top: 40px;
            padding: 20px;
            color: #777;
            font-size: 0.9rem;
            border-top: 1px solid #ddd;
        }
    </style>
</head>
<body>

    <header>
        <h1>🌍 Projeto Copa do Mundo 🏆</h1>
        <p>Clique na bandeira de um país para descobrir suas curiosidades e títulos mundiais!</p>
    </header>

    <main class="container-bandeiras">
        <div class="cartao-bandeira"><img src="África do Sul.png" alt="África do Sul"><p>África do Sul</p></div>
        <div class="cartao-bandeira"><img src="Alemanha.png" alt="Alemanha"><p>Alemanha</p></div>
        <div class="cartao-bandeira"><img src="Angentina.png" alt="Angentina"><p>Argentina</p></div>
        <div class="cartao-bandeira"><img src="Argélia.png" alt="Argélia"><p>Argélia</p></div>
        <div class="cartao-bandeira"><img src="Arábia Saudita.png" alt="Arábia Saudita"><p>Arábia Saudita</p></div>
        <div class="cartao-bandeira"><img src="Austrália.avif" alt="Austrália"><p>Austrália</p></div>
        <div class="cartao-bandeira"><img src="Áustria.png" alt="Áustria"><p>Áustria</p></div>
        <div class="cartao-bandeira"><img src="Bélgica.png" alt="Bélgica"><p>Bélgica</p></div>
        <div class="cartao-bandeira"><img src="Bolívia.png" alt="Bolívia"><p>Bolívia</p></div>
        <div class="cartao-bandeira"><img src="Bósnia e Herzegovina.png" alt="Bósnia e Herzegovina"><p>Bósnia e Herz.</p></div>
        <div class="cartao-bandeira"><img src="Brasil.png" alt="Brasil"><p>Brasil</p></div>
        <div class="cartao-bandeira"><img src="Cabo Verde.png" alt="Cabo Verde"><p>Cabo Verde</p></div>
        <div class="cartao-bandeira"><img src="Canadá.png" alt="Canadá"><p>Canadá</p></div>
        <div class="cartao-bandeira"><img src="Catar.png" alt="Catar"><p>Catar</p></div>
        <div class="cartao-bandeira"><img src="Colômbia.png" alt="Colômbia"><p>Colômbia</p></div>
        <div class="cartao-bandeira"><img src="Coreia do Sul.png" alt="Coreia do Sul"><p>Coreia do Sul</p></div>
        <div class="cartao-bandeira"><img src="Costa do Marfim.png" alt="Costa do Marfim"><p>Costa do Marfim</p></div>
        <div class="cartao-bandeira"><img src="Croácia.png" alt="Croácia"><p>Croácia</p></div>
        <div class="cartao-bandeira"><img src="Curaçao.png" alt="Curaçao"><p>Curaçao</p></div>
        <div class="cartao-bandeira"><img src="Egito.png" alt="Egito"><p>Egito</p></div>
        <div class="cartao-bandeira"><img src="Equador.jpg" alt="Equador"><p>Equador</p></div>
        <div class="cartao-bandeira"><img src="Escócia.png" alt="Escócia"><p>Escócia</p></div>
        <div class="cartao-bandeira"><img src="Espanha.png" alt="Espanha"><p>Espanha</p></div>
        <div class="cartao-bandeira"><img src="Estados Unidos.png" alt="Estados Unidos"><p>Estados Unidos</p></div>
        <div class="cartao-bandeira"><img src="França.png" alt="França"><p>França</p></div>
        <div class="cartao-bandeira"><img src="Gana.png" alt="Gana"><p>Gana</p></div>
        <div class="cartao-bandeira"><img src="Haiti.png" alt="Haiti"><p>Haiti</p></div>
        <div class="cartao-bandeira"><img src="Holanda.png" alt="Holanda"><p>Holanda</p></div>
        <div class="cartao-bandeira"><img src="Inglaterra.png" alt="Inglaterra"><p>Inglaterra</p></div>
        <div class="cartao-bandeira"><img src="Irã.png" alt="Irã"><p>Irã</p></div>
        <div class="cartao-bandeira"><img src="Iraque.png" alt="Iraque"><p>Iraque</p></div>
        <div class="cartao-bandeira"><img src="Japão.png" alt="Japão"><p>Japão</p></div>
        <div class="cartao-bandeira"><img src="Jordânia.png" alt="Jordânia"><p>Jordânia</p></div>
        <div class="cartao-bandeira"><img src="Marrocos.png" alt="Marrocos"><p>Marrocos</p></div>
        <div class="cartao-bandeira"><img src="México.png" alt="México"><p>México</p></div>
        <div class="cartao-bandeira"><img src="Noruega.png" alt="Noruega"><p>Noruega</p></div>
        <div class="cartao-bandeira"><img src="Nova Zelândia.png" alt="Nova Zelândia"><p>Nova Zelândia</p></div>
        <div class="cartao-bandeira"><img src="Panamá.png" alt="Panamá"><p>Panamá</p></div>
        <div class="cartao-bandeira"><img src="Paraguai.png" alt="Paraguai"><p>Paraguai</p></div>
        <div class="cartao-bandeira"><img src="Portugal.png" alt="Portugal"><p>Portugal</p></div>
        <div class="cartao-bandeira"><img src="República Democrática do Congo.png" alt="República Democrática do Congo"><p>RD do Congo</p></div>
        <div class="cartao-bandeira"><img src="República Tcheca.png" alt="República Tcheca"><p>Rep. Tcheca</p></div>
        <div class="cartao-bandeira"><img src="Senegal.png" alt="Senegal"><p>Senegal</p></div>
        <div class="cartao-bandeira"><img src="Suécia.png" alt="Suécia"><p>Suécia</p></div>
        <div class="cartao-bandeira"><img src="Suíça.png" alt="Suíça"><p>Suíça</p></div>
        <div class="cartao-bandeira"><img src="Tunísia.png" alt="Tunísia"><p>Tunísia</p></div>
        <div class="cartao-bandeira"><img src="Turquia.png" alt="Turquia"><p>Turquia</p></div>
        <div class="cartao-bandeira"><img src="Uruguai.png" alt="Uruguai"><p>Uruguai</p></div>
        <div class="cartao-bandeira"><img src="Uzbequistão.png" alt="Uzbequistão"><p>Uzbequistão</p></div>
    </main>

    <footer>
        <p>Desenvolvido para o Sábado 10h da Júlia ⚽</p>
    </footer>

    <script>
        const dadosPaises = {
            "Alemanha": { estreia: "1934", titulos: "4 (1954, 1974, 1990, 2014)", curiosidade: "É uma das seleções mais consistentes da história, chegando a 8 finais." },
            "Angentina": { estreia: "1930", titulos: "3 (1978, 1986, 2022)", curiosidade: "Foi a grande campeã da Copa do Catar com show de Lionel Messi." },
            "Argélia": { estreia: "1982", titulos: "Não possui", curiosidade: "Em 1982, protagonizou uma das maiores zebras ao vencer a Alemanha Ocidental por 2x1." },
            "Arábia Saudita": { estreia: "1994", titulos: "Não possui", curiosidade: "Chocou o mundo em 2022 ao vencer a Argentina de virada na fase de grupos." },
            "Austrália": { estreia: "1974", titulos: "Não possui", curiosidade: "Apesar de ser da Oceania, disputa as eliminatórias pela Ásia para ter maior nível competitivo." },
            "Brasil": { estreia: "1930", titulos: "5 (1958, 1962, 1970, 1994, 2002)", curiosidade: "É o único país que disputou TODAS as edições de Copas do Mundo e o maior vencedor." },
            "Bélgica": { estreia: "1930", titulos: "Não possui", curiosidade: "Sua melhor campanha foi em 2018, na Rússia, conquistando o 3º lugar em cima da Inglaterra." },
            "Canadá": { estreia: "1986", titulos: "Não possui", curiosidade: "A Copa de 2022 no Catar foi apenas a sua segunda participação na história." },
            "Catar": { estreia: "2022", titulos: "Não possui", curiosidade: "Estreou em Copas em 2022 justamente por ser o país sede do torneio." },
            "Colômbia": { estreia: "1962", titulos: "Não possui", curiosidade: "Em 2014 fez sua melhor campanha, chegando às quartas de final com James Rodríguez brilhando." },
            "Coreia do Sul": { estreia: "1954", titulos: "Não possui", curiosidade: "Surpreendeu o mundo em 2002 ao chegar na semifinal jogando em casa." },
            "Costa do Marfim": { estreia: "2006", titulos: "Não possui", curiosidade: "Sua geração de ouro liderada por Didier Drogba jogou três Copas seguidas (06, 10 e 14)." },
            "Croácia": { estreia: "1998", titulos: "Não possui", curiosidade: "Um país jovem que já foi vice-campeão em 2018 e terceiro lugar em 1998 e 2022." },
            "Espanha": { estreia: "1934", titulos: "1 (2010)", curiosidade: "Encantou o mundo com o estilo de jogo 'Tiki-Taka' na Copa da África do Sul." },
            "Estados Unidos": { estreia: "1930", titulos: "Não possui", curiosidade: "Conquistou o 3º lugar na primeiríssima Copa do Mundo em 1930." },
            "França": { estreia: "1930", titulos: "2 (1998, 2018)", curiosidade: "Chegou na final em duas Copas seguidas recentes (2018 e 2022) liderada por Mbappé." },
            "Holanda": { estreia: "1934", titulos: "Não possui", curiosidade: "Conhecida como a 'Laranja Mecânica', é a maior vice-campeã sem títulos (3 vices: 1974, 1978 e 2010)." },
            "Inglaterra": { estreia: "1950", titulos: "1 (1966)", curiosidade: "Inventores do futebol, ganharam sua única Copa jogando em casa com um gol polêmico na final." },
            "Japão": { estreia: "1998", titulos: "Não possui", curiosidade: "Em 2022, venceu Alemanha e Espanha na fase de grupos e encantou o mundo limpando o vestiário." },
            "Marrocos": { estreia: "1970", titulos: "Não possui", curiosidade: "Fez história em 2022 sendo a primeira seleção africana a chegar em uma semifinal de Copa." },
            "México": { estreia: "1930", titulos: "Não possui", curiosidade: "É um dos países que mais vezes jogou a Copa e já sediou o torneio duas vezes (1970 e 1986)." },
            "Portugal": { estreia: "1966", titulos: "Não possui", curiosidade: "Sua melhor campanha foi logo na estreia em 1966, ficando em 3º lugar com o lendário Eusébio." },
            "Uruguai": { estreia: "1930", titulos: "2 (1930, 1950)", curiosidade: "Venceu a primeira Copa da história e protagonizou o 'Maracanazo' contra o Brasil em 1950." }
        };

        document.addEventListener("DOMContentLoaded", () => {
            const bandeiras = document.querySelectorAll(".cartao-bandeira img");

            bandeiras.forEach(img => {
                img.addEventListener("click", () => {
                    let nomePais = img.getAttribute("alt") || img.src.split('/').pop().split('.')[0];
                    nomePais = decodeURIComponent(nomePais);

                    const info = dadosPaises[nomePais];

                    if (info) {
                        alert(
                            `🌍 PAÍS: ${nomePais}\n` +
                            `📅 Primeira Copa: ${info.estreia}\n` +
                            `🏆 Títulos Mundiais: ${info.titulos}\n\n` +
                            `✨ Curiosidade: ${info.curiosidade}`
                        );
                    } else {
                        alert(`Bandeira do(a) ${nomePais}.\n\n📅 Primeira Copa e títulos: Dados em breve!\n✨ Curiosidade: Seleção participante de torneios internacionais.`);
                    }
                });
            });
        });
    </script>
</body>
</html>