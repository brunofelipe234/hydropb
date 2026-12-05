// --- ELEMENTOS DO DOM ---
const nonequinho = document.getElementById('nonequinho');
const mapa = document.getElementById('mapa');
const camera = document.getElementById('camera');
const telaInicial = document.getElementById('tela-inicial');
const btnIniciar = document.getElementById('btn-iniciar');

const btnInspecionar = document.getElementById('btn-inspecionar');
const modalInfo = document.getElementById('modal-info');
const btnFecharModal = document.getElementById('fechar-modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalImagem = document.getElementById('modal-imagem');
const modalDescricao = document.getElementById('modal-descricao');
const modalMeta = document.getElementById('modal-meta');
const contadorExploracao = document.getElementById('contador-exploracao');
const nivelExplorador = document.getElementById('nivel-explorador');
const progressoExploracao = document.getElementById('progresso-exploracao');
const statusProximidade = document.getElementById('status-proximidade');
const textoProximidade = document.getElementById('texto-proximidade');
const missaoTitulo = document.getElementById('missao-titulo');
const missaoTexto = document.getElementById('missao-texto');
const btnNovaMissao = document.getElementById('btn-nova-missao');
const toast = document.getElementById('toast');
const buscaAcudes = document.getElementById('busca-acudes');
const contadorTabela = document.getElementById('contador-tabela');

// --- VARIÁVEIS DE ESTADO DO JOGO ---
let jogoAtivo = false;
let jogoPausado = false;
let posX = 2000;
let posY = 1500; 
let velocidadeBase = 430;
let velocidade = 430;
const tamanhoPersonagem = 30;
const larguraMapa = 5200;
const alturaMapa = 3400;
const distanciaInteracao = 72;
let elementoAtual = null;
let ultimaAtualizacao = 0;
let missaoAtual = null;
let tempoToast;
const descobertas = new Set();
const chaveProgresso = 'hydropb-progresso-v2';
const filtrosAtivos = { bacias: true, acudes: true, usuario: true };

// Teclas do Notebook
const teclas = {
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false
};

// Joystick Virtual
const joystickZone = document.getElementById('joystick-zone');
const joystickStick = document.getElementById('joystick-stick');
let joystickAtivo = false;
let joystickVector = { x: 0, y: 0 };
let joystickPointerId = null;

// --- DADOS DAS BACIAS HIDROGRÁFICAS ---
const baciasHidrograficas = [
     {
        id: 1,
        x: 3185,
        y: 1928,
        nome: "Bacia do Rio Paraíba",
        imagem: "Captura de tela 2026-09-07 163329.png", 
        descricao: "A bacia do rio Paraíba é a segunda maior bacia hidrográfica do estado da Paraíba, com cerca de 20.070 km² (aproximadamente 38% do território estadual), abrangendo 85 municípios e atendendo cerca de 1,8 milhão de habitantes (52% da população do estado), incluindo as duas maiores cidades: João Pessoa e Campina Grande. O rio Paraíba nasce na Serra de Jabitacá, no município de Monteiro (PB), e percorre o estado até desaguar no Oceano Atlântico"
    },
    {
        id: 2,
        x: 1985, 
        y: 1338,
        nome: "Bacia do Rio Piranhas",
        imagem: "Rio piranhas.jpg", 
        descricao: "A bacia do rio Piranhas (Piancó Piranhas Açu) é a maior da Região Hidrográfica Atlântico Nordeste Oriental, com cerca de 43.680 km², ocupando 60% da Paraíba e 40% do Rio Grande do Norte, em clima semiárido. O rio nasce na Serra de Piancó (PB) e deságua no Atlântico próximo a Macau (RN), sendo naturalmente intermitente e dependente de grandes reservatórios para abastecimento e irrigação."
    },
    {
        id: 3,
        x: 4445, 
        y: 1237,
        nome: "Bacia do Rio Mamanguape",
        imagem: "Captura de tela 2026-09-07 164938.png", 
        descricao: "A bacia do rio Mamanguape está localizada no litoral norte da Paraíba, em região de clima tropical úmido, e é conhecida por seu estuário bem preservado, com extensos manguezais que abrigam o peixe-boi-marinho e sustentam comunidades tradicionais, incluindo a aldeia indígena potiguara. O rio Mamanguape nasce na Serra da Raiz e percorre cerca de 80 km até desaguar no Oceano Atlântico, na Barra de Mamanguape, formando uma paisagem de manguezais, coqueirais, arrecifes e águas tranquilas, com importância ecológica, cultural e econômica para a região."
    },
    {
        id: 4,
        x: 3834, 
        y: 1182,
        nome: "Bacia do Rio Curimataú",
        imagem: "Captura de tela 2026-09-07 165920.png", 
        descricao: "A bacia do rio Curimataú está localizada no interior da Paraíba, em região de clima semiárido, e abrange parte do estado vizinho do Rio Grande do Norte. O rio Curimataú tem cerca de 126 km de extensão, nasce no Planalto da Borborema (região de Bananeiras e Areia, PB) e percorre o interior paraibano até desaguar no Oceano Atlântico, próximo a Baía da Traição, no litoral norte. Sua bacia é caracterizada por regime intermitente típico do semiárido, com vazões muito variáveis ao longo do ano, e tem importância para abastecimento local, agricultura familiar e pecuária, além de apresentar trechos de ocupação tradicional e práticas de convivência com a seca."
    },
    {
        id: 5,
        x: 4845, 
        y: 2049,
        nome: "Bacia do Rio Gramame",
        imagem: "Captura de tela 2026-09-07 165246.png", 
        descricao: "A bacia do rio Gramame está localizada no litoral sul da Paraíba, em região de clima tropical úmido, e é uma das mais importantes do estado por abastecer cerca de 70% da população de João Pessoa. O rio Gramame nasce no município de Pedras de Fogo e percorre aproximadamente 110 km, atravessando sete municípios (Pedras de Fogo, São Miguel de Taipu, Cruz do Espírito Santo, Santa Rita, Alhandra, Conde e João Pessoa) até desaguar no Oceano Atlântico, próximo à praia de Jacumã, no município do Conde."
    },
    {
        id: 6,
        x: 4500, 
        y: 1000,
        nome: "Bacia do Rio Camaratuba",
        imagem: "Captura de tela 2026-09-07 165628.png", 
        descricao: "A bacia do rio Camaratuba está localizada no litoral norte da Paraíba, em região de clima tropical úmido, e é uma das menores bacias costeiras do estado. O rio Camaratuba nasce no município de Serra da Raiz, no Planalto da Borborema, e percorre cerca de 60 a 70 km em direção ao oceano, desaguando em foz do tipo estuário entre os municípios de Baía da Traição e Mataraca, onde forma manguezais que sustentam a pesca artesanal e comunidades tradicionais, incluindo territórios indígenas potiguaras. Sua bacia é caracterizada por regime relativamente perene no baixo curso, com importância ecológica e socioeconômica local, mas sofre pressões de ocupação irregular, poluição e degradação de matas ciliares."
    },
    {
        id: 7,
        x: 4866, 
        y: 2172,
        nome: "Bacia do Rio Abiaí",
        imagem: "Captura de tela 2026-09-07 165301.png", 
        descricao: "A bacia do rio Abiaí está localizada no litoral sul da Paraíba, em região de clima tropical úmido e totalmente inserida no bioma da Mata Atlântica. O rio Abiaí nasce da confluência dos rios Taperubus e Cupissura, com contribuição do riacho Pitanga, e deságua no Oceano Atlântico próximo ao município de Alhandra, na divisa com Pernambuco. Sua área de drenagem é de aproximadamente 449,5 km², com perímetro de 110,5 km, sendo uma das menores bacias costeiras do estado, mas de grande importância ecológica por abrigar remanescentes de Mata Atlântica e manguezais estuarinos que sustentam a pesca artesanal e comunidades tradicionais."
    },
    {
        id: 8,
        x: 4713, 
        y: 881,
        nome: "Bacia do Rio guaju",
        imagem: "Captura de tela 2026-09-07 165716.png", 
        descricao: "A bacia do rio Guaju está localizada no litoral norte da Paraíba, em região de clima tropical úmido, e é uma das menores bacias costeiras do estado. O rio Guaju nasce no município de Capim, percorre cerca de 50 km em direção ao oceano e deságua no Atlântico entre os municípios de Rio Tinto e Lucena, formando um estuário com manguezais que sustentam a pesca artesanal e comunidades tradicionais, incluindo territórios indígenas. Sua bacia é caracterizada por regime relativamente perene no baixo curso, com importância ecológica e socioeconômica local, mas sofre pressões de ocupação irregular, poluição e degradação de matas ciliares."
    },
    {
        id: 9,
        x: 3415, 
        y: 973,
        nome: "Bacia do Rio jacu",
        imagem: "Captura de tela 2026-09-07 170115.png", 
        descricao: "O rio Jacuípe está localizado no litoral sul da Paraíba, em região de clima tropical úmido e Mata Atlântica. Ele é o principal formador do rio Soé, com o Mangereba como seu afluente mais importante, e sua bacia abrange áreas dos municípios de Santa Rita e Bayeux, com forte presença de canaviais e projetos agrícolas no vale. O rio deságua no estuário do rio Paraíba, próximo a João Pessoa, e sua bacia tem importância para agricultura, abastecimento local e ecossistemas costeiros, mas sofre pressões de ocupação urbana e poluição."
    },
    {
        id: 10,
        x: 4654, 
        y: 1516,
        nome: "Bacia do Rio miriri",
        imagem: "Captura de tela 2026-09-07 165114.png", 
        descricao: "A bacia do rio Miriri está localizada no litoral norte da Paraíba, em região de clima tropical úmido. O rio Miriri nasce no limite dos municípios de Mari e Sapé, percorre cerca de 50 km em direção ao oceano e deságua no Atlântico entre os municípios de Santa Rita e Rio Tinto, na localidade conhecida como Barra do Miriri, onde forma estuário com manguezais que sustentam a pesca artesanal e comunidades tradicionais. Sua bacia é caracterizada por regime relativamente perene no baixo curso, com importância para abastecimento humano e animal, pequenos projetos de irrigação e atividades pesqueiras, mas sofre pressões de ocupação irregular, poluição e degradação de matas ciliares"
    },
    {
        id: 11,
        x: 3375, 
        y: 772,
        nome: "Bacia do Rio Trairi",
        imagem: "Captura de tela 2026-09-07 170132.png", 
        descricao: "A bacia do rio Trairi está localizada no agreste e litoral sul da Paraíba, em região de transição entre o semiárido e o clima tropical úmido. O rio Trairi nasce no município de Gurinhém, no Planalto da Borborema, e percorre cerca de 120 km em direção ao oceano, desaguando no Atlântico próximo ao município de Conde, ao sul de João Pessoa. Sua bacia abrange municípios como Gurinhém, Alagoinha, Itabaiana, Fagundes, Lagoa Salgada, Puxinanã, São Sebastião de Lagoa de Roça, entre outros, e tem importância para abastecimento humano e animal, agricultura familiar e pecuária, além de apresentar trechos de ocupação tradicional e práticas de convivência com a seca. O regime do rio é intermitente no alto e médio cursos, tornando‑se mais perene no baixo curso, próximo ao litoral."
    }
];

// --- DADOS DOS AÇUDES E LAGOS ---
const acudesELagos = [
    {
        id: 101,
        x: 1410,
        y: 2300,
        nome: "Açude Gloria",
        tipo: "Ressevatorio",
        municipio: "Juru",
        capacidade: "1.349.980 m³",
        imagem: "Captura de tela 2026-08-31 161333.png"
    },
    {
        id: 102,
        x: 1330,
        y: 2300,
        nome: "Açude Timbaúba",
        tipo: "Açude",
        municipio: "Juru",
        capacidade: "15.438.572 m³",
        imagem: "Captura de tela 2026-08-31 161457.png"
    },
    {
        id: 103,
        x: 1220,
        y: 2300,
        nome: "Açude Tavares II",
        tipo: "Reservatorio",
        municipio: "Tavares",
        capacidade: "9.000.000 m³",
        imagem: "Captura de tela 2026-08-31 162427.png"
    },
     {
        id: 104,
        x: 1300,
        y: 2360,
        nome: "Açude Novo II",
        tipo: "Lago",
        municipio: "Tavares",
        capacidade: "Não Informda",
        imagem: "Captura de tela 2026-08-31 163142.png"
    },
    {
        id: 105,
        x: 1100,
        y: 2450,
        nome: "Açude Macapá",
        tipo: "corpo de água",
        municipio: "Princesa isabel",
        capacidade: "Não Informda",
        imagem: "Captura de tela 2026-08-31 164557.png"
    },
     {
        id: 106,
        x: 1100,
        y: 2370,
        nome: "Açude Jatobá II",
        tipo: "Ressevatorio",
        municipio: "Princesa isabel",
        capacidade: "6.487.200 m³",
        imagem: "Captura de tela 2026-08-31 165204.png"
    },
    {
        id: 107,
        x: 880,
        y: 2490,
        nome: "Açude Catolé",
        tipo: "Ressevatorio",
        municipio: "Manaira",
        capacidade: "10.500.000 m³",
        imagem: "Captura de tela 2026-08-31 170422.png"
    },
    {
        id: 108,
        x: 750,
        y: 2400,
        nome: "Açude Posso redondo",
        tipo: "Resevatorio",
        municipio: "Santana de Mangueira",
        capacidade: "8.931.340 m³",
        imagem: "Captura de tela 2026-08-31 171336.png"
    },
     {
        id: 108,
        x: 900,
        y: 2300,
        nome: "Açude Bruscas",
        tipo: "Ressevatorio",
        municipio: "Curral velho",
        capacidade: "38.206.463 m³",
        imagem: "Captura de tela 2026-08-31 172324.png"
    },
     {
        id: 109,
        x: 1100,
        y: 2200,
        nome: "Açude Saco",
        tipo: "Resevatorio",
        municipio: "Novo olinda",
        capacidade: "97.488.089 m³",
        imagem: "Captura de tela 2026-08-31 173225.png"
    },
    {
        id: 110,
        x: 1130,
        y: 2180,
        nome: "Açude Minador",
        tipo: "Resevatorio",
        municipio: "Novo olinda",
        capacidade: "não informado",
        imagem: "Captura de tela 2026-08-31 173649.png"
    },
    {
        id: 111,
        x: 1180,
        y: 2120,
        nome: "Açude Queimadas",
        tipo: "Resevatorio",
        municipio: "Santana dos Garrotes",
        capacidade: "15.625.338 m³",
        imagem: "Captura de tela 2026-08-31 182828.png"
    },
    {
        id: 112,
        x: 1390,
        y: 2000,
        nome: "Jenipapeiro (Buiú)",
        tipo: "Resevatorio",
        municipio: "Olho D'Água",
        capacidade: "70.757.250 m³",
        imagem: "Captura de tela 2026-08-31 183824.png"
    },
    {
        id: 113,
        x: 1200,
        y: 1620,
        nome: "Coremas",
        tipo: "Resevatorio",
        municipio: "Coremas",
        capacidade: "591.646.222 m³",
        imagem: "Captura de tela 2026-08-31 185440.png"
    },
    {
        id: 114,
        x: 1100,
        y: 1620,
        nome: "Mãe dÁgua",
        tipo: "Resevatorio",
        municipio: "Coremas",
        capacidade: "567.999.136 m³",
        imagem: "Captura de tela 2026-08-31 185806.png"
    },
    {
        id: 115,
        x: 1170,
        y: 1730,
        nome: "açude do governo",
        tipo: "Resevatorio",
        municipio: "Piancó",
        capacidade: "Não informado m³",
        imagem: "Captura de tela 2026-08-31 190332.png"
    },
    {
        id: 116,
        x: 900,
        y: 1950,
        nome: "Cachoeira dos Alves",
        tipo: "Resevatorio",
        municipio: "itaporanga",
        capacidade: "10.611.196 m³",
        imagem: "Captura de tela 2026-08-31 191013.png"
    },
     {
        id: 117,
        x: 930,
        y: 2140,
        nome: "Açude Riacho Verde",
        tipo: "Resevatorio",
        municipio: "Boa Ventura",
        capacidade: "1.256.250 m³",
        imagem: "Captura de tela 2026-08-31 193212.png"
    },
    {
        id: 118,
        x: 770,
        y: 2140,
        nome: "Açude Gravatá",
        tipo: "Resevatorio",
        municipio: "Diamante",
        capacidade: "não informado",
        imagem: "Captura de tela 2026-08-31 195243.png"
    },
    {
        id: 118,
        x: 730,
        y: 2070,
        nome: "Açude Vazente",
        tipo: "Resevatorio",
        municipio: "Diamante",
        capacidade: "9.091.200 m³",
        imagem: "Captura de tela 2026-08-31 195636.png"
    },
    {
        id: 119,
        x: 630,
        y: 2100,
        nome: "Açude Piranhas",
        tipo: "Resevatorio",
        municipio: "Ibiria",
        capacidade: "25.696.200 m³",
        imagem: "Captura de tela 2026-08-31 200606.png"
    },
     {
        id: 120,
        x: 463,
        y: 2234,
        nome: "Açude Serra Vermelha",
        tipo: "Resevatorio",
        municipio: "Conceição",
        capacidade: "11.801.173 m³",
        imagem: "Captura de tela 2026-08-31 201356.png"
    },
    {
        id: 121,
        x: 450,
        y: 2350,
        nome: "Açude Santa Inês",
        tipo: "Resevatorio",
        municipio: "Santa Inês",
        capacidade: "26.115.250 m³",
        imagem: "Captura de tela 2026-08-31 202051.png"
    },
    {
        id: 122,
        x: 550,
        y: 1970,
        nome: "Açude Bartolomeu I",
        tipo: "Resevatorio",
        municipio: "Bonito de Santa Fè",
        capacidade: "17.570.556 m³",
        imagem: "Captura de tela 2026-08-31 202837.png"
    },
    {
        id: 123,
        x: 592,
        y: 2024,
        nome: "Açude Video",
        tipo: "Resevatorio",
        municipio: "Conceição",
        capacidade: "17.570.556 m³",
        imagem: "Captura de tela 2026-08-31 203241.png"
    },
    {
        id: 124,
        x: 423,
        y: 2256,
        nome: "Açude Condado",
        tipo: "Resevatorio",
        municipio: "Conceição",
        capacidade: "35.016.000 m³",
        imagem: "Captura de tela 2026-09-01 193548.png"
    },
    {
        id: 125,
        x: 899,
        y: 1801,
        nome: "Açude Conchus",
        tipo: "Resevatorio",
        municipio: "Itaporanga",
        capacidade: "4.200.000,00 m³",
        imagem: "Captura de tela 2026-09-01 194603.png"
    },
    {
        id: 126,
        x: 730,
        y: 1820,
        nome: "Açude Pimenta",
        tipo: "Resevatorio",
        municipio: "São José de Caiana",
        capacidade: "255.744 m³",
        imagem: "Captura de tela 2026-09-01 195441.png"
    },
    {
        id: 127,
        x: 648,
        y: 1792,
        nome: "Açude Cafundó",
        tipo: "Resevatorio",
        municipio: "Serra Grande",
        capacidade: "313.680 m³",
        imagem: "Captura de tela 2026-09-01 200116.png"
    },
    {
        id: 127,
        x: 492,
        y: 1836,
        nome: "Açude",
        tipo: "Resevatorio",
        municipio: "Bonito de Santa Fé",
        capacidade: "não informada",
        imagem: "Captura de tela 2026-09-01 200527.png"
    },
    {
        id: 128,
        x: 1041,
        y: 1806,
        nome: "Açude Estevam",
        tipo: "Resevatorio",
        municipio: "piancó",
        capacidade: "não informada",
        imagem: "Captura de tela 2026-09-01 201039.png"
    },
    {
        id: 129,
        x: 837,
        y: 1647,
        nome: "Açude Frutuoso II",
        tipo: "Resevatorio",
        municipio: "Aguiar",
        capacidade: "3.517.220,00 m³",
        imagem: "Captura de tela 2026-09-01 202139.png"
    },
     {
        id: 130,
        x: 762,
        y: 1589,
        nome: "Açude Lancha",
        tipo: "Resevatorio",
        municipio: "Aguiar",
        capacidade: "5.675.800,00 m³",
        imagem: "Captura de tela 2026-09-01 202310.png"
    },
    {
        id: 131,
        x: 675,
        y: 1544,
        nome: "Açude Bom Jessus",
        tipo: "Resevatorio",
        municipio: "Carrapateira",
        capacidade: "343.800 m³",
        imagem: "Captura de tela 2026-09-01 203004.png"
    },
     {
        id: 132,
        x: 541,
        y: 1542,
        nome: "Açude Engenheiro Avidos",
        tipo: "Resevatorio",
        municipio: "São José de Piranhas",
        capacidade: "293.617.376,00 m³",
        imagem: "Captura de tela 2026-09-01 203933.png"
    },
    {
        id: 133,
        x: 494,
        y: 1627,
        nome: "Açude São José I",
        tipo: "Resevatorio",
        municipio: "São José de Piranhas",
        capacidade: "3.051.125,00 m³",
        imagem: "Captura de tela 2026-09-01 204109.png"
    },
    {
        id: 134,
        x: 400,
        y: 1251,
        nome: "Açude Lagoa do Arroz",
        tipo: "Resevatorio",
        municipio: "Cajazeiras",
        capacidade: "80.388.537,00  m³",
        imagem: "Captura de tela 2026-09-01 205236.png"
    },
    {
        id: 135,
        x: 448,
        y: 1370,
        nome: "Açude Grande de Cajazeiras",
        tipo: "Resevatorio",
        municipio: "Cajazeiras",
        capacidade: "não informado",
        imagem: "Captura de tela 2026-09-01 205517.png"
    },
    {
        id: 136,
        x: 250,
        y: 1401,
        nome: "Açude Cachoeira da Vaca",
        tipo: "Resevatorio",
        municipio: "Cachoeira dos Índios",
        capacidade: "339.156,00 m³",
        imagem: "Captura de tela 2026-09-01 210655.png"
    },
    {
        id: 137,
        x: 340,
        y: 1243,
        nome: "Açude do Escurinho",
        tipo: "Resevatorio",
        municipio: "Bom Jesus",
        capacidade: "não informada",
        imagem: "Captura de tela 2026-09-01 211000.png"
    },
     {
        id: 138,
        x: 585,
        y: 1094,
        nome: "Açude Chupadouro ",
        tipo: "Resevatorio",
        municipio: "São João do Rio do Peixe",
        capacidade: "2.764.100 m³",
        imagem: "Captura de tela 2026-09-01 212028.png"
    },
    {
        id: 139,
        x: 486,
        y: 1061,
        nome: "Açude Pilões",
        tipo: "Resevatorio",
        municipio: "São João do Rio do Peixe",
        capacidade: "7.888.854,00 m³",
        imagem: "Captura de tela 2026-09-01 212345.png"
    },
    {
        id: 140,
        x: 381,
        y: 896,
        nome: "Açude Gamela",
        tipo: "Resevatorio",
        municipio: "Triunfo",
        capacidade: "472.926 m³",
        imagem: "Captura de tela 2026-09-01 213036.png"
    },
    {
        id: 141,
        x: 492,
        y: 661,
        nome: "Açude Posso Dantas",
        tipo: "Resevatorio",
        municipio: "Poço Dantas",
        capacidade: "Não Informado",
        imagem: "Captura de tela 2026-09-01 213410.png"
    },
    {
        id: 142,
        x: 549,
        y: 861,
        nome: "Açude Capivara",
        tipo: "Resevatorio",
        municipio: "Uiraúna",
        capacidade: "37.549.827 m³",
        imagem: "Captura de tela 2026-09-01 214142.png"
    },
     {
        id: 143,
        x: 638,
        y: 822,
        nome: "Açude Arrojado",
        tipo: "Resevatorio",
        municipio: "Uiraúna",
        capacidade: "3.596.180 m³",
        imagem: "Captura de tela 2026-09-01 214246.png"
    },
    {
        id: 144,
        x: 788,
        y: 891,
        nome: "Açude Serra Branca",
        tipo: "Resevatorio",
        municipio: "Vieiropolis",
        capacidade: "não informada",
        imagem: "Captura de tela 2026-09-01 220238.png"
    },
    {
    id: 145,
    x: 737,
    y: 1261,
    nome: "São Gonçalo",
    tipo: "Resevatorio",
    municipio: "Sousa",
    capacidade: "44.600.000 m³",
    imagem: "Captura de tela 2026-09-01 220651.png"
},
{
    id: 146,
    x: 893,
    y: 870,
    nome: "Açude Roça Nova",
    tipo: "Resevatorio",
    municipio: "Lastro",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-01 221121.png"
},
{
    id: 147,
    x: 893,
    y: 1420,
    nome: "Jenipapeiro",
    tipo: "Resevatorio",
    municipio: "São José da Lagoa Tapada",
    capacidade: "1.948.300 m³",
    imagem: "Captura de tela 2026-09-01 221657.png"
},
{
    id: 148,
    x: 1049,
    y: 1172,
    nome: "Açude jaguarão",
    tipo: "Resevatorio",
    municipio: "Aparecida",
    capacidade: "Não Informada",
    imagem: "Captura de tela 2026-09-01 222152.png"
},
{
    id: 149,
    x: 1040,
    y: 918,
    nome: "Açude Paraíso (Luiz Oliveira)",
    tipo: "Resevatorio",
    municipio: "São Francisco",
    capacidade: "5.340.024 m³",
    imagem: "Captura de tela 2026-09-01 222759.png"
},
{
    id: 150,
    x: 1552,
    y: 2140,
    nome: "Açude Bom Jesus",
    tipo: "Resevatorio",
    municipio: "àgua Branca",
    capacidade: "14.636.457,00 m³",
    imagem: "Captura de tela 2026-09-02 141348.png"
},
{
    id: 151,
    x: 1660,
    y: 1986,
    nome: "Açude Albino",
    tipo: "Resevatorio",
    municipio: "Imaculada",
    capacidade: "1.833.955,00 m³",
    imagem: "Captura de tela 2026-09-02 141750.png"
},
{
    id: 152,
    x: 1919,
    y: 1861,
    nome: "Açude Riacho das Moças",
    tipo: "Resevatorio",
    municipio: "Matureiá",
    capacidade: "6.413.411,00 m³",
    imagem: "Captura de tela 2026-09-02 142441.png"
},
{
    id: 153,
    x: 1961,
    y: 1807,
    nome: "Açude Bastiana",
    tipo: "Resevatorio",
    municipio: "Teixeira",
    capacidade: "1.271.560,00 m³",
    imagem: "Captura de tela 2026-09-02 142849.png"
},
{
    id: 154,
    x: 1981,
    y: 1834,
    nome: "Açude Sabonete",
    tipo: "Resevatorio",
    municipio: "Teixeira",
    capacidade: "1.952.540,00 m³",
    imagem: "Captura de tela 2026-09-02 143423.png"
},
{
    id: 155,
    x: 2056,
    y: 1838,
    nome: "Açude São Francisco II",
    tipo: "Resevatorio",
    municipio: "Teixeira",
    capacidade: "4.920.720 m³",
    imagem: "Captura de tela 2026-09-02 144202.png"
},
{
    id: 156,
    x: 2199,
    y: 1918,
    nome: "Açude Jeremias",
    tipo: "Resevatorio",
    municipio: "Desterro",
    capacidade: "4.658.430 m³",
    imagem: "Captura de tela 2026-09-02 144603.png"
},
{
    id: 157,
    x: 2228,
    y: 1827,
    nome: "Açude Coronel Jueca",
    tipo: "Resevatorio",
    municipio: "Desterro",
    capacidade: "6.126.875,00 m³",
    imagem: "Captura de tela 2026-09-02 145132.png"
},
{
    id: 158,
    x: 1420,
    y: 1584,
    nome: "Açude Emas",
    tipo: "Resevatorio",
    municipio: "Emas",
    capacidade: "2.013.750 m³",
    imagem: "Captura de tela 2026-09-02 145715.png"
},
{
    id: 159,
    x: 1359,
    y: 1434,
    nome: "Açude Parede",
    tipo: "Resevatório",
    municipio: "Cajazeirinhas",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 150025.png"
},
{
    id: 160,
    x: 1349,
    y: 1338,
    nome: "Açude Vázea Redonda",
    tipo: "Resevatório",
    municipio: "Cajazeirinhas",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 151006.png"
},
{
    id: 161,
    x: 1202,
    y: 1157,
    nome: "Açude Grotão",
    tipo: "Resevatório",
    municipio: "Ponbal",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 151543.png"
},
{
    id: 162,
    x: 1237,
    y: 913,
    nome: "Açude Paraíso (Luiz Oliveira)",
    tipo: "Resevatório",
    municipio: "São Francisco",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 152749.png"
},
{
    id: 163,
    x: 1031,
    y: 987,
    nome: "Açude Pai João",
    tipo: "Resevatório",
    municipio: "Lagoa",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 153352.png"
},
{
    id: 164,
    x: 1307,
    y: 806,
    nome: "Açude Carneiro",
    tipo: "Resevatorio",
    municipio: "Jericó",
    capacidade: "31.285.875 m³",
    imagem: "Captura de tela 2026-09-02 153744.png"
},
{
    id: 165,
    x: 1493,
    y: 703,
    nome: "Açude riacho dos cavalos",
    tipo: "Resevatorio",
    municipio: "riacho dos cavalos",
    capacidade: "17.699.000,00 m³",
    imagem: "Captura de tela 2026-09-02 154126.png"
},
{
    id: 166,
    x: 1793,
    y: 713,
    nome: "Açude Escondido",
    tipo: "Resevatorio",
    municipio: "São Bento",
    capacidade: "Naõ Informado",
    imagem: "Captura de tela 2026-09-02 154909.png"
},
{
    id: 167,
    x: 1687,
    y: 579,
    nome: "Açude Santa Rosa",
    tipo: "Resevatorio",
    municipio: "Brejo do cruz",
    capacidade: "2.843.984,00 m³",
    imagem: "Captura de tela 2026-09-02 155536.png"
},
{
    id: 168,
    x: 1655,
    y: 472,
    nome: "Açude Escondido",
    tipo: "Resevatorio",
    municipio: "Belem do Brejo do Cruz",
    capacidade: "16.579.250,00 m³",
    imagem: "Captura de tela 2026-09-02 160237.png"
},
{
    id: 169,
    x: 1799,
    y: 401,
    nome: "Açude Baião",
    tipo: "Resevatorio",
    municipio: "Belem do Brejo do Cruz",
    capacidade: "39.224.628,00 m³",
    imagem: "Captura de tela 2026-09-02 160551.png"
},
{
    id: 170,
    x: 1713,
    y: 357,
    nome: "Açude Direito",
    tipo: "Resevatorio",
    municipio: "Belem do Brejo do Cruz",
    capacidade: "Não Informada",
    imagem: "Captura de tela 2026-09-02 160734.png"
},
{
    id: 171,
    x: 1554,
    y: 1599,
    nome: "Açude Cachoeira dos Cegos",
    tipo: "Resevatorio",
    municipio: "Catingueira",
    capacidade: "71.887.047,00 m³",
    imagem: "Captura de tela 2026-09-02 161318.png"
},
{
    id: 172,
    x: 1603,
    y: 1384,
    nome: "Açude Engenheiro Arcoverde",
    tipo: "Resevatorio",
    municipio: "Condado",
    capacidade: "36.834.375 m³",
    imagem: "Captura de tela 2026-09-02 194954.png"
},
{
    id: 173,
    x: 1662,
    y: 1338,
    nome: "Açude da Pedra",
    tipo: "Resevatorio",
    municipio: "Malta",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 195411.png"
},
{
    id: 174,
    x: 1570,
    y: 986,
    nome: "Açude da Cachoeira",
    tipo: "Resevatorio",
    municipio: "Paulista",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 195912.png"
},
{
    id: 175,
    x: 1904,
    y: 1124,
    nome: "Açude do Bois",
    tipo: "Resevatorio",
    municipio: "São José de Espirinhas",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 200421.png"
},
{
    id: 176,
    x: 1828,
    y: 1727,
    nome: "Açude Capoeira",
    tipo: "Resevatorio",
    municipio: "Mãe d'água",
    capacidade: "53.450.000,00 m³",
    imagem: "Captura de tela 2026-09-02 200924.png"
},
{
    id: 177,
    x: 1840,
    y: 1643,
    nome: "Açude Firmino Gayoso",
    tipo: "Resevatorio",
    municipio: "Santa Teresinha",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 201507.png"
},
{
    id: 178,
    x: 1961,
    y: 1569,
    nome: "Açude Jatobá I",
    tipo: "Resevatorio",
    municipio: "Patos",
    capacidade: "17.516.000 m³",
    imagem: "Captura de tela 2026-09-02 202000.png"
},
{
    id: 179,
    x: 2008,
    y: 1599,
    nome: "Açude Farinha",
    tipo: "Resevatorio",
    municipio: "Patos",
    capacidade: "25.738.500 m³",
    imagem: "Captura de tela 2026-09-02 202204.png"
},
{
    id: 180,
    x: 1797,
    y: 1420,
    nome: "Açude Varzea Alegra",
    tipo: "Resevatorio",
    municipio: "Patos",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 202508.png"
},
{
    id: 181,
    x: 2141,
    y: 1541,
    nome: "Açude da Bola",
    tipo: "Resevatorio",
    municipio: "quixaba",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 202826.png"
},
{
    id: 182,
    x: 2214,
    y: 1419,
    nome: "Açude São Mamede",
    tipo: "Resevatorio",
    municipio: "São Mamede",
    capacidade: "15.791.280 m³",
    imagem: "Captura de tela 2026-09-02 203500.png"
},
{
    id: 183,
    x: 2254,
    y: 1199,
    nome: "Açude Trapiá",
    tipo: "Resevatorio",
    municipio: "Várzea",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 203730.png"
},
{
    id: 184,
    x: 2422,
    y: 1388,
    nome: "Açude Santa Luzia",
    tipo: "Resevatorio",
    municipio: "Santa Luzia",
    capacidade: "11.960.250 m³",
    imagem: "Captura de tela 2026-09-02 204153.png"
},
{
    id: 185,
    x: 2413,
    y: 1833,
    nome: "Açude Taperoá II (Manoel Marcionilo)",
    tipo: "Resevatorio",
    municipio: "Taperoá",
    capacidade: "15.148.900 m³",
    imagem: "Captura de tela 2026-09-02 204904.png"
},
{
    id: 186,
    x: 2509,
    y: 1805,
    nome: "Açude Lagoa do Meio",
    tipo: "Resevatorio",
    municipio: "Taperoá",
    capacidade: "6.647.875 m³",
    imagem: "Captura de tela 2026-09-02 205046.png"
},
{
    id: 187,
    x: 2725,
    y: 1697,
    nome: "Açude Mucutu",
    tipo: "Resevatorio",
    municipio: "Taperoá",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-02 205451.png"
},
{
    id: 188,
    x: 2583,
    y: 1200,
    nome: "Açude São José IV",
    tipo: "Resevatorio",
    municipio: "São José do Sabugi",
    capacidade: "554.100,00 m³",
    imagem: "Captura de tela 2026-09-04 173016.png"
},
{
    id: 189,
    x: 2435,
    y: 1994,
    nome: "Açude Livramento (Russos)",
    tipo: "Resevatorio",
    municipio: "Livramento",
    capacidade: "2.432.420,00 m³",
    imagem: "Captura de tela 2026-09-04 173742.png"
},
{
    id: 190,
    x: 2399,
    y: 1953,
    nome: "Açude Verde",
    tipo: "Resevatorio",
    municipio: "Livramento",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-04 173925.png"
},
{
    id: 191,
    x: 2549,
    y: 2030,
    nome: "Açude São José III",
    tipo: "Resevatorio",
    municipio: "São José dos cordeiros",
    capacidade: "956.000,00 m³",
    imagem: "Captura de tela 2026-09-04 174247.png"
},
{
    id: 192,
    x: 2413,
    y: 2356,
    nome: "Açude Sumé",
    tipo: "Resevatorio",
    municipio: "Sumé",
    capacidade: "44.864.100 m³",
    imagem: "Captura de tela 2026-09-04 174625.png"
},
{
    id: 193,
    x: 2147,
    y: 2382,
    nome: "Açude Ouro Velho",
    tipo: "Resevatorio",
    municipio: "Ouro Velho",
    capacidade: "1.675.800 m³",
    imagem: "Captura de tela 2026-09-04 175257.png"
},
{
    id: 194,
    x: 2231,
    y: 2382,
    nome: "Açude São Paulo",
    tipo: "Resevatorio",
    municipio: "Prata",
    capacidade: "8.455.500 m³",
    imagem: "Captura de tela 2026-09-04 175455.png"
},
{
    id: 195,
    x: 2212,
    y: 2456,
    nome: "Açude Prata II",
    tipo: "Resevatorio",
    municipio: "Prata",
    capacidade: "1.308.433 m³",
    imagem: "Captura de tela 2026-09-04 175824.png"
},
{
    id: 196,
    x: 2258,
    y: 2690,
    nome: "Açude São José II",
    tipo: "Resevatorio",
    municipio: "Monteiro",
    capacidade: "1.311.540 m³",
    imagem: "Captura de tela 2026-09-04 180438.png"
},
{
    id: 197,
    x: 2312,
    y: 2713,
    nome: "Açude Poções",
    tipo: "Resevatorio",
    municipio: "Monteiro",
    capacidade: "29.861.562 m³",
    imagem: "Captura de tela 2026-09-04 180656.png"
},
{
    id: 198,
    x: 2007,
    y: 2780,
    nome: "Açude Pocinhos",
    tipo: "Resevatorio",
    municipio: "Monteiro",
    capacidade: "6.789.305,00 m³",
    imagem: "Captura de tela 2026-09-04 181012.png"
},
{
    id: 199,
    x: 2211,
    y: 2749,
    nome: "Açude Serrote",
    tipo: "Resevatorio",
    municipio: "Monteiro",
    capacidade: "5.709.000 m³",
    imagem: "Captura de tela 2026-09-04 181408.png"
},
{
    id: 200,
    x: 2328,
    y: 3011,
    nome: "Açude Santo Antônio",
    tipo: "Resevatorio",
    municipio: "São Sebastião do Umbuzeiro",
    capacidade: "24.424.130 m³",
    imagem: "Captura de tela 2026-09-04 181915.png"
},
{
    id: 201,
    x: 2482,
    y: 2730,
    nome: "Açude Camalaú",
    tipo: "Resevatorio",
    municipio: "Camalaú",
    capacidade: "48.107.240 m³",
    imagem: "Captura de tela 2026-09-04 182211.png"
},
{
    id: 202,
    x: 2698,
    y: 2628,
    nome: "Açude Cordeiro",
    tipo: "Resevatorio",
    municipio: "Congo",
    capacidade: "69.965.945 m³",
    imagem: "Captura de tela 2026-09-04 182424.png"
},
{
    id: 203,
    x: 2691,
    y: 2175,
    nome: "Açude Serra Branca II",
    tipo: "Resevatorio",
    municipio: "Serra Branca",
    capacidade: "14.042.568 m³",
    imagem: "Captura de tela 2026-09-04 183027.png"
},
{
    id: 204,
    x: 2720,
    y: 2147,
    nome: "Açude Serra Branca I",
    tipo: "Resevatorio",
    municipio: "Serra Branca",
    capacidade: "2.117.062 m³",
    imagem: "Captura de tela 2026-09-04 183204.png"
},
{
    id: 205,
    x: 2724,
    y: 1570,
    nome: "Açude da Barra",
    tipo: "Resevatorio",
    municipio: "Assunção",
    capacidade: "Nâo informado",
    imagem: "Captura de tela 2026-09-04 184031.png"
},
{
    id: 206,
    x: 2820,
    y: 1391,
    nome: "Açude Riacho Fundo",
    tipo: "Resevatorio",
    municipio: "Ternório",
    capacidade: "298.616,00 m³",
    imagem: "Captura de tela 2026-09-04 184522.png"
},
{
    id: 207,
    x: 2859,
    y: 2573,
    nome: "Açude Campos",
    tipo: "Resevatorio",
    municipio: "Caraúbas",
    capacidade: "6.594.392 m³",
    imagem: "Captura de tela 2026-09-04 185435.png"
},
{
    id: 208,
    x: 2890,
    y: 2068,
    nome: "Açude Namorado",
    tipo: "Resevatorio",
    municipio: "São João do Cariri",
    capacidade: "2.118.980 m³",
    imagem: "Captura de tela 2026-09-04 185826.png"
},
{
    id: 209,
    x: 2928,
    y: 1827,
    nome: "Açude Gurjão",
    tipo: "Resevatorio",
    municipio: "Gurjão",
    capacidade: "3.786.215,00 m³",
    imagem: "Captura de tela 2026-09-04 190150.png"
},
{
    id: 210,
    x: 3116,
    y: 1562,
    nome: "Açude Soledade",
    tipo: "Resevatorio",
    municipio: "Soledade",
    capacidade: "27.058.000,00 m³",
    imagem: "Captura de tela 2026-09-04 190602.png"
},
{
    id: 211,
    x: 2921,
    y: 1364,
    nome: "Açude Cacinbinha",
    tipo: "Resevatorio",
    municipio: "São Vicente do Seridó",
    capacidade: "2.156.560,00 m³",
    imagem: "Captura de tela 2026-09-04 191006.png"
},
{
    id: 212,
    x: 3120,
    y: 1432,
    nome: "Açude Felismina Queiroz",
    tipo: "Resevatorio",
    municipio: "Cubiti",
    capacidade: "2.060.000,00 m³",
    imagem: "Captura de tela 2026-09-04 191406.png"
},
{
    id: 213,
    x: 3105,
    y: 757,
    nome: "Açude Várzea Grande",
    tipo: "Resevatorio",
    municipio: "Picui",
    capacidade: "21.532.659,00 m³",
    imagem: "Captura de tela 2026-09-04 193136.png"
},
{
    id: 214,
    x: 3368,
    y: 873,
    nome: "Boqueirão do Cais",
    tipo: "Resevatorio",
    municipio: "Cuité",
    capacidade: "12.367.300,00 m³",
    imagem: "Captura de tela 2026-09-04 193503.png"
},
{
    id: 215,
    x: 3482,
    y: 833,
    nome: "Açude Retiro",
    tipo: "Resevatorio",
    municipio: "Cuité",
    capacidade: "40.500.000,00 m³",
    imagem: "Captura de tela 2026-09-04 193829.png"
},
{
    id: 216,
    x: 3289,
    y: 1123,
    nome: "Açude Santa Rita do Cais",
    tipo: "Resevatorio",
    municipio: "Sussêgo",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-04 194112.png"
},
{
    id: 217,
    x: 3240,
    y: 1449,
    nome: "Açude Olivedos",
    tipo: "Resevatorio",
    municipio: "Olivedos",
    capacidade: "5.875.124,00 m³",
    imagem: "Captura de tela 2026-09-04 195211.png"
    
},
{
    id: 218,
    x: 2990,
    y: 2359,
    nome: "Açude São Domingos",
    tipo: "Resevatorio",
    municipio: "São Domingos do cariri",
    capacidade: "7.760.200,00 m³",
    imagem: "Captura de tela 2026-09-04 195636.png"
},
{
    id: 219,
    x: 3110,
    y: 2520,
    nome: "Açude Bichinho",
    tipo: "Resevatorio",
    municipio: "São Miguel",
    capacidade: "4.574.375,00 m³",
    imagem: "Captura de tela 2026-09-04 200315.png"
},
{
    id: 220,
    x: 3274,
    y: 2236,
    nome: "Açude Epitácio Pessoa",
    tipo: "Resevatorio",
    municipio: "Boqueirão",
    capacidade: "466.525.964,00 m³",
    imagem: "Captura de tela 2026-09-04 200753.png"
},
{
    id: 221,
    x: 3274,
    y: 2236,
    nome: "Açude Epitácio Pessoa",
    tipo: "Resevatorio",
    municipio: "Boqueirão",
    capacidade: "466.525.964,00 m³",
    imagem: "Captura de tela 2026-09-04 200753.png"
},
{
    id: 222,
    x: 3539,
    y: 1359,
    nome: "Açude Algodão",
    tipo: "Resevatorio",
    municipio: "Algodão de jandaíra",
    capacidade: "1.025.425,00 m³",
    imagem: "Captura de tela 2026-09-04 201154.png"
},
{
    id: 223,
    x: 3539,
    y: 1159,
    nome: "Açude Curimataú",
    tipo: "Resevatorio",
    municipio: "Barra de Santa Rosa",
    capacidade: "5.989.250,00 m³",
    imagem: "Captura de tela 2026-09-04 201633.png"
},
{
    id: 224,
    x: 3442,
    y: 1155,
    nome: "Açude Poleiros",
    tipo: "Resevatorio",
    municipio: "Barra de Santa Rosa",
    capacidade: "7.933.700,00 m³",
    imagem: "Captura de tela 2026-09-04 201854.png"
},
{
    id: 225,
    x: 3773,
    y: 1083,
    nome: "Açude Cacimba de Várzea",
    tipo: "Resevatorio",
    municipio: "Casserengue",
    capacidade: "9.264.321,00 m³",
    imagem: "Captura de tela 2026-09-04 202407.png"
},
{
    id: 226,
    x: 3610,
    y: 1543,
    nome: "Açude Covão",
    tipo: "Resevatorio",
    municipio: "Areial",
    capacidade: "672.260,00 m³",
    imagem: "Captura de tela 2026-09-04 202924.png"
},
{
    id: 227,
    x: 3608,
    y: 1630,
    nome: "Açude Emídio",
    tipo: "Resevatorio",
    municipio: "Montadas",
    capacidade: "415.770,00 m³",
    imagem: "Captura de tela 2026-09-04 204753.png"
},
{
    id: 228,
    x: 2583,
    y: 1697,
    nome: "Açude Milhã (Evaldo Gonçalves)",
    tipo: "Resevatorio",
    municipio: "Puxinanã",
    capacidade: "802.684,00 m³",
    imagem: "Captura de tela 2026-09-04 205116.png"
},
{
    id: 229,
    x: 3433,
    y: 1951,
    nome: "Açude Longradouro",
    tipo: "Resevatorio",
    municipio: "Campina Grande",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-04 205540.png"
},
{
    id: 230,
    x: 3777,
    y: 1909,
    nome: "Açude José Rodrigues",
    tipo: "Resevatorio",
    municipio: "Campina Grande",
    capacidade: "22.332.348,00 m³",
    imagem: "Captura de tela 2026-09-04 210037.png"
},
{
    id: 231,
    x: 3828,
    y: 1993,
    nome: "Açude Gavião",
    tipo: "Resevatorio",
    municipio: "Fagundes",
    capacidade: "1.450.840,00 m³",
    imagem: "Captura de tela 2026-09-04 210357.png"
},
{
    id: 232,
    x: 3580,
    y: 1702,
    nome: "Açude Milhã (Evaldo Gonçalves)",
    tipo: "Resevatorio",
    municipio: "Puxinanã",
    capacidade: "802.684,00 m³",
    imagem: "Captura de tela 2026-09-04 211116.png"
},
{
    id: 233,
    x: 3688,
    y: 1611,
    nome: "Açude Manguape",
    tipo: "Resevatorio",
    municipio: "São Sebastião da Lagoa da Roça",
    capacidade: "655.375,00 m³",
    imagem: "Captura de tela 2026-09-04 211752.png"
},
{
    id: 234,
    x: 3720,
    y: 1628,
    nome: "Açude São Sebastião",
    tipo: "Resevatorio",
    municipio: "São Sebastião da Lagoa da Roça",
    capacidade: "453.075,00 m³",
    imagem: "Captura de tela 2026-09-04 212006.png"
},
{
    id: 235,
    x: 3753,
    y: 870,
    nome: "Açude do Limão",
    tipo: "Resevatorio",
    municipio: "Araruna",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-05 124555.png"
},
{
    id: 236,
    x: 3928,
    y: 1043,
    nome: "Açude Jandaia",
    tipo: "Resevatorio",
    municipio: "Bananeiras",
    capacidade: "10.032.266,00 m³",
    imagem: "Captura de tela 2026-09-05 125044.png"
},
{
    id: 237,
    x: 3819,
    y: 1282,
    nome: "Açude Arara",
    tipo: "Resevatorio",
    municipio: "Arara",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-05 125318.png"
},
{
    id: 238,
    x: 3833,
    y: 1461,
    nome: "Açude Vaca Brava",
    tipo: "Resevatorio",
    municipio: "Areia",
    capacidade: "3.783.556,00 m³",
    imagem: "Captura de tela 2026-09-05 130102.png"
},
{
    id: 238,
    x: 3925,
    y: 1391,
    nome: "Açude Saulo Maia",
    tipo: "Resevatorio",
    municipio: "Areia",
    capacidade: "9.833.615,00 m³",
    imagem: "Captura de tela 2026-09-05 125648.png"
},
{
    id: 239,
    x: 3846,
    y: 1563,
    nome: "Açude Nova Camará",
    tipo: "Resevatorio",
    municipio: "Lagoa Nova",
    capacidade: "26.581.614,00 m³",
    imagem: "Captura de tela 2026-09-06 093351.png"
},
{
    id: 240,
    x: 3851,
    y: 1690,
    nome: "Açude Sindô Ribeiro",
    tipo: "Resevatorio",
    municipio: "Massaranduba",
    capacidade: "3.022.715,00 m³",
    imagem: "Captura de tela 2026-09-06 094029.png"
},
{
    id: 241,
    x: 3892,
    y: 1695,
    nome: "Açude Massaranduba",
    tipo: "Resevatorio",
    municipio: "Massaranduba",
    capacidade: "604.390,00 m³",
    imagem: "Captura de tela 2026-09-06 094329.png"
},
{
    id: 242,
    x: 4002,
    y: 2194,
    nome: "Açude Acauã (Argemiro de Figueiredo)",
    tipo: "Resevatorio",
    municipio: "Aroeiras",
    capacidade: "253.142.247,00 m³",
    imagem: "Captura de tela 2026-09-06 094859.png"
},
{
    id: 243,
    x: 4020,
    y: 1902,
    nome: "Açude da Sudema",
    tipo: "Resevatorio",
    municipio: "Ingá",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-06 095558.png"
},
{
    id: 244,
    x: 3978,
    y: 1781,
    nome: "Açude Chã dos Pereiras",
    tipo: "Resevatorio",
    municipio: "Ingá",
    capacidade: "1.965.600,00 m³",
    imagem: "Captura de tela 2026-09-06 100013.png"
},
{
    id: 245,
    x: 3924,
    y: 1719,
    nome: "Açude Chupadouro II",
    tipo: "Resevatorio",
    municipio: "Serra Redonda",
    capacidade: "634.620,00 m³",
    imagem: "Captura de tela 2026-09-06 100326.png"
},
{
    id: 246,
    x: 4021,
    y: 1701,
    nome: "Açude Brejinho",
    tipo: "Resevatorio",
    municipio: "Juarez Távora",
    capacidade: "789.000,00 m³",
    imagem: "Captura de tela 2026-09-06 100835.png"
},
{
    id: 248,
    x: 3965,
    y: 1499,
    nome: "Açude Pitombeira",
    tipo: "Resevatorio",
    municipio: "Lagoa Grande",
    capacidade: "não Informado",
    imagem: "Captura de tela 2026-09-06 101615.png"
},
{
    id: 249,
    x: 4075,
    y: 1408,
    nome: "Açude Tauá",
    tipo: "Resevatorio",
    municipio: "Alagoinha",
    capacidade: "8.573.500,00 m³",
    imagem: "Captura de tela 2026-09-06 102245.png"
},
{
    id: 250,
    x: 3990,
    y: 1214,
    nome: "Açude Canafístula II",
    tipo: "Resevatorio",
    municipio: "Borborema",
    capacidade: "4.102.626,00 m³",
    imagem: "Captura de tela 2026-09-06 103025.png"
},
{
    id: 251,
    x: 4026,
    y: 1125,
    nome: "Açude Lagoa do Matias",
    tipo: "Resevatorio",
    municipio: "Bananeiras",
    capacidade: "1.239.883,00 m³",
    imagem: "Captura de tela 2026-09-06 103527.png"
},
{
    id: 252,
    x: 4205,
    y: 1075,
    nome: "Açude Duas Estradas",
    tipo: "Resevatorio",
    municipio: "Serra da Raiz",
    capacidade: "410.260,00 m³",
    imagem: "Captura de tela 2026-09-06 104134.png"
},
{
    id: 253,
    x: 4167,
    y: 1119,
    nome: "Açude Suspiro ",
    tipo: "Resevatorio",
    municipio: "Suspiro",
    capacidade: "276.400,00 m³",
    imagem: "Captura de tela 2026-09-06 104429.png"
},
{
    id: 254,
    x: 4176,
    y: 1297,
    nome: "Açude Guarabira ",
    tipo: "Resevatorio",
    municipio: "Guarabira",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-06 104857.png"
},
{
    id: 255,
    x: 4216,
    y: 1871,
    nome: "Açude Mendonça ",
    tipo: "Resevatorio",
    municipio: "Mogeiro",
    capacidade: "Não Informado",
    imagem: "Captura de tela 2026-09-06 105423.png"
},
{
    id: 256,
    x: 4347,
    y: 1340,
    nome: "Açude Araçagi ",
    tipo: "Resevatorio",
    municipio: "Araçagi",
    capacidade: "63.289.037,00 m³",
    imagem: "Captura de tela 2026-09-06 110000.png"
},
{
    id: 257,
    x: 4599,
    y: 1261,
    nome: "Açude Jangada",
    tipo: "Resevatorio",
    municipio: "Mamanguape",
    capacidade: "470.000,00 m³",
    imagem: "Captura de tela 2026-09-06 111223.png"
},
{
    id: 258,
    x: 4393,
    y: 1582,
    nome: "Açude Olho dÁgua",
    tipo: "Resevatorio",
    municipio: "Mari",
    capacidade: "868.320,00 m³",
    imagem: "Captura de tela 2026-09-06 111755.png"
},
{
    id: 259,
    x: 4487,
    y: 1602,
    nome: "Açude São Salvador",
    tipo: "Resevatorio",
    municipio: "Sapé",
    capacidade: "12.657.520,00 m³",
    imagem: "Captura de tela 2026-09-06 115510.png"
},
{
    id: 260,
    x: 4854,
    y: 1707,
    nome: "Açude Marés",
    tipo: "Resevatorio",
    municipio: "João Pessoa",
    capacidade: "2.136.637,00 m³",
    imagem: "Captura de tela 2026-09-06 115836.png"
},
{
    id: 261,
    x: 4762,
    y: 1890,
    nome: "Açude Mamuaba",
    tipo: "Resevatorio",
    municipio: "Alhandra",
    capacidade: "56.937.000,00 m³",
    imagem: "Captura de tela 2026-09-06 120249.png"
}







];

// --- SISTEMA DE EXPLORAÇÃO, NOVAS MECÂNICAS E AÇUDES DO USUÁRIO ---

// Chaves de armazenamento local
const chaveAcudesUsuario = 'hydropb-acudes-usuario-v1';
const chaveConquistas = 'hydropb-conquistas-v1';

// Variáveis das novas mecânicas
let acudesDoUsuario = [];
let pontosExploracao = [];
let zoomLevel = 1.0;
const minZoom = 0.35;
const maxZoom = 1.5;
let turboAtivo = false;
let somHabilitado = localStorage.getItem('hydropb-som') !== 'false';
let modoSelecaoAtivo = false;
let abaCatalogoAtiva = 'todos';
let fotoUploadBase64 = '';
let conquistasDesbloqueadas = new Set();
let totalMissoesConcluidas = 0;

// Catálogo de Conquistas da Paraíba
const catalogoConquistas = [
    {
        id: 'primeira_gota',
        titulo: 'Primeira Gota',
        icone: '🌊',
        descricao: 'Descubra seu primeiro recurso hídrico no mapa da Paraíba.'
    },
    {
        id: 'engenheiro_hidrico',
        titulo: 'Engenheiro Hídrico',
        icone: '🏗️',
        descricao: 'Cadastre seu próprio açude ou lago no mapa com foto ou coordenadas.'
    },
    {
        id: 'cartografo_sertao',
        titulo: 'Cartógrafo do Sertão',
        icone: '🗺️',
        descricao: 'Explore e inspecione pelo menos 5 pontos hídricos diferentes.'
    },
    {
        id: 'mestre_bacias',
        titulo: 'Mestre das Bacias',
        icone: '👑',
        descricao: 'Visite as principais bacias hidrográficas do estado da Paraíba.'
    },
    {
        id: 'expedicao_relampago',
        titulo: 'Expedição Relâmpago',
        icone: '⚡',
        descricao: 'Ative o modo Turbo de velocidade para cruzar os relevos da Paraíba.'
    },
    {
        id: 'visao_panoramica',
        titulo: 'Olhar de Águia',
        icone: '🔭',
        descricao: 'Use o zoom panorâmico para visualizar o estado completo de cima.'
    },
    {
        id: 'navegador_pb',
        titulo: 'Navegador da Paraíba',
        icone: '🧭',
        descricao: 'Conclua 3 missões da rota guiada pela bússola.'
    },
    {
        id: 'compartilhador_hidrico',
        titulo: 'Partilha Solidária',
        icone: '📦',
        descricao: 'Exporte seus açudes cadastrados em formato JSON.'
    }
];

// --- SÍNTESE DE ÁUDIO COM WEB AUDIO API ---
let audioCtx = null;
function obterAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function tocarSom(tipo) {
    if (!somHabilitado) return;
    try {
        const ctx = obterAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        if (tipo === 'gota') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.28);
        } else if (tipo === 'conquista') {
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.08);
                gain.gain.setValueAtTime(0.2, now + idx * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.32);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.08);
                osc.stop(now + idx * 0.08 + 0.35);
            });
        } else if (tipo === 'clique') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(580, now);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.06);
        } else if (tipo === 'turbo') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.2);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.22);
        } else if (tipo === 'teleporte') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(280, now + 0.25);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.28);
        }
    } catch (e) {
        // Áudio desativado no navegador
    }
}

function alternarSom() {
    somHabilitado = !somHabilitado;
    localStorage.setItem('hydropb-som', String(somHabilitado));
    const btnSom = document.getElementById('btn-som');
    if (btnSom) btnSom.textContent = somHabilitado ? '🔊' : '🔇';
    mostrarToast(somHabilitado ? 'Efeitos sonoros ativados! 🔊' : 'Efeitos sonoros desativados. 🔇');
    if (somHabilitado) tocarSom('clique');
}

// --- CONQUISTAS ---
function carregarConquistas() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveConquistas) || '[]');
        if (Array.isArray(salvo)) {
            salvo.forEach(id => conquistasDesbloqueadas.add(id));
        }
    } catch (e) {
        conquistasDesbloqueadas = new Set();
    }
}

function salvarConquistas() {
    try {
        localStorage.setItem(chaveConquistas, JSON.stringify([...conquistasDesbloqueadas]));
    } catch (e) {
        console.warn('Não foi possível salvar conquistas.', e);
    }
}

function desbloquearConquista(id) {
    if (conquistasDesbloqueadas.has(id)) return;
    const conquista = catalogoConquistas.find(c => c.id === id);
    if (!conquista) return;

    conquistasDesbloqueadas.add(id);
    salvarConquistas();
    tocarSom('conquista');
    mostrarToast(`🏆 Conquista Desbloqueada: ${conquista.icone} ${conquista.titulo}!`);
    renderizarConquistas();
}

function renderizarConquistas() {
    const container = document.getElementById('grade-conquistas');
    const contador = document.getElementById('conquistas-contador');
    const barra = document.getElementById('barra-conquistas-progresso');
    if (!container) return;

    container.replaceChildren();
    let total = catalogoConquistas.length;
    let obtidas = conquistasDesbloqueadas.size;
    let percentual = (obtidas / total) * 100;

    if (contador) contador.textContent = `${obtidas} / ${total}`;
    if (barra) barra.style.width = `${percentual}%`;

    catalogoConquistas.forEach(item => {
        const desbloqueada = conquistasDesbloqueadas.has(item.id);
        const card = document.createElement('div');
        card.className = `card-conquista ${desbloqueada ? 'desbloqueada' : 'bloqueada'}`;

        card.innerHTML = `
            <div class="conquista-icone-wrap">${item.icone}</div>
            <div class="conquista-detalhes">
                <div class="conquista-titulo">
                    <span>${item.titulo}</span>
                    <span class="conquista-badge ${desbloqueada ? 'badge-desbloqueada' : 'badge-bloqueada'}">
                        ${desbloqueada ? 'Concluída' : 'Bloqueada'}
                    </span>
                </div>
                <p class="conquista-desc">${item.descricao}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- GESTÃO DE AÇUDES DO USUÁRIO (CADASTRAR, EDITAR, EXCLUIR, EXPORTAR) ---
function carregarAcudesUsuario() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveAcudesUsuario) || '[]');
        if (Array.isArray(salvo)) {
            acudesDoUsuario = salvo.map((item, idx) => ({
                ...item,
                categoria: item.categoria || 'Açude da Comunidade',
                chaveExploracao: item.chaveExploracao || `usuario-${item.id || idx}`,
                criadoPorUsuario: true
            }));
        }
    } catch (e) {
        console.warn('Erro ao carregar açudes do usuário', e);
        acudesDoUsuario = [];
    }
}

function salvarAcudesUsuarioStorage() {
    try {
        localStorage.setItem(chaveAcudesUsuario, JSON.stringify(acudesDoUsuario));
    } catch (e) {
        console.warn('Erro ao salvar açudes do usuário', e);
    }
}

function rebuildPontosExploracao() {
    baciasHidrograficas.forEach((ponto, indice) => {
        ponto.categoria = 'Bacia hidrográfica';
        ponto.chaveExploracao = `bacia-${indice}`;
    });
    acudesELagos.forEach((ponto, indice) => {
        ponto.categoria = 'Açude ou lago';
        ponto.chaveExploracao = `acude-${indice}`;
    });

    pontosExploracao = [...baciasHidrograficas, ...acudesELagos, ...acudesDoUsuario];
}

function abrirModalCriarAcude(dados = null) {
    const modal = document.getElementById('modalCriarAcude');
    const form = document.getElementById('form-criar-acude');
    const titulo = document.getElementById('modal-criar-titulo');
    if (!modal || !form) return;

    form.reset();
    fotoUploadBase64 = '';
    removerFotoAcude();

    if (dados) {
        titulo.textContent = '✏️ Editar Meu Açude';
        document.getElementById('acude-editando-id').value = dados.id;
        document.getElementById('acude-nome').value = dados.nome || '';
        document.getElementById('acude-municipio').value = dados.municipio || '';
        document.getElementById('acude-tipo').value = dados.tipo || 'Açude';
        document.getElementById('acude-capacidade').value = dados.capacidade || '';
        document.getElementById('acude-x').value = dados.x;
        document.getElementById('acude-y').value = dados.y;
        document.getElementById('acude-icone').value = dados.icone || '💧';
        document.getElementById('acude-cor').value = dados.cor || '#ffd600';
        document.getElementById('acude-descricao').value = dados.descricao || '';
        if (dados.imagem) {
            if (dados.imagem.startsWith('data:')) {
                fotoUploadBase64 = dados.imagem;
                mostrarPreviewFoto(dados.imagem);
            } else {
                document.getElementById('acude-imagem-url').value = dados.imagem;
                mostrarPreviewFoto(dados.imagem);
            }
        }
    } else {
        titulo.textContent = '➕ Cadastrar Meu Açude';
        document.getElementById('acude-editando-id').value = '';
        // Preenche por padrão com a posição próxima ao personagem
        document.getElementById('acude-x').value = Math.round(posX);
        document.getElementById('acude-y').value = Math.round(posY);
    }

    abrirModal('modalCriarAcude');
}

function usarPosicaoAtualParaAcude() {
    document.getElementById('acude-x').value = Math.round(posX);
    document.getElementById('acude-y').value = Math.round(posY);
    tocarSom('clique');
    mostrarToast(`Posição atual capturada: X=${Math.round(posX)}, Y=${Math.round(posY)}`);
}

function processarUploadFoto(event) {
    const arquivo = event.target.files?.[0];
    if (!arquivo) return;

    if (arquivo.size > 2.5 * 1024 * 1024) {
        alert('Por favor, selecione uma imagem de até 2.5MB para que caiba no armazenamento local.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        fotoUploadBase64 = e.target.result;
        mostrarPreviewFoto(fotoUploadBase64);
        tocarSom('clique');
    };
    reader.readAsDataURL(arquivo);
}

function mostrarPreviewFoto(src) {
    const container = document.getElementById('preview-foto-container');
    const img = document.getElementById('preview-foto');
    if (container && img) {
        img.src = src;
        container.style.display = 'block';
    }
}

function removerFotoAcude() {
    fotoUploadBase64 = '';
    const urlInput = document.getElementById('acude-imagem-url');
    if (urlInput) urlInput.value = '';
    const fileInput = document.getElementById('acude-imagem-file');
    if (fileInput) fileInput.value = '';
    const container = document.getElementById('preview-foto-container');
    if (container) container.style.display = 'none';
}

function salvarAcudeUsuario(event) {
    event.preventDefault();

    const idEditando = document.getElementById('acude-editando-id').value;
    const nome = document.getElementById('acude-nome').value.trim();
    const municipio = document.getElementById('acude-municipio').value.trim();
    const tipo = document.getElementById('acude-tipo').value;
    const capacidade = document.getElementById('acude-capacidade').value.trim() || 'Não informada';
    const x = Math.round(parseFloat(document.getElementById('acude-x').value) || posX);
    const y = Math.round(parseFloat(document.getElementById('acude-y').value) || posY);
    const icone = document.getElementById('acude-icone').value || '💧';
    const cor = document.getElementById('acude-cor').value || '#ffd600';
    const descricao = document.getElementById('acude-descricao').value.trim();
    const urlFoto = document.getElementById('acude-imagem-url').value.trim();
    const imagem = fotoUploadBase64 || urlFoto || '';

    if (!nome || !municipio) {
        alert('Por favor, informe pelo menos o nome e o município do açude.');
        return;
    }

    if (idEditando) {
        // Editando existente
        const idx = acudesDoUsuario.findIndex(item => String(item.id) === String(idEditando));
        if (idx !== -1) {
            acudesDoUsuario[idx] = {
                ...acudesDoUsuario[idx],
                nome,
                municipio,
                tipo,
                capacidade,
                x,
                y,
                icone,
                cor,
                descricao,
                imagem,
                atualizadoEm: Date.now()
            };
            mostrarToast(`Açude "${nome}" atualizado com sucesso!`);
        }
    } else {
        // Novo açude
        const novoId = 'usuario-' + Date.now();
        const novoAcude = {
            id: novoId,
            nome,
            municipio,
            tipo,
            capacidade,
            x,
            y,
            icone,
            cor,
            descricao,
            imagem,
            categoria: 'Açude da Comunidade',
            chaveExploracao: novoId,
            criadoPorUsuario: true,
            criadoEm: Date.now()
        };
        acudesDoUsuario.push(novoAcude);
        desbloquearConquista('engenheiro_hidrico');
        mostrarToast(`✨ Açude "${nome}" fincado com sucesso no mapa da Paraíba!`);
    }

    salvarAcudesUsuarioStorage();
    rebuildPontosExploracao();
    recriarMarcadores();
    preencherTabelaAcudes(buscaAcudes?.value || '', abaCatalogoAtiva);
    atualizarHUD();
    fecharModal('modalCriarAcude');
    tocarSom('gota');
}

function editarAcudeUsuario(id) {
    const ponto = acudesDoUsuario.find(item => String(item.id) === String(id));
    if (!ponto) return;
    fecharTodosOsModais();
    abrirModalCriarAcude(ponto);
}

function excluirAcudeUsuario(id) {
    const ponto = acudesDoUsuario.find(item => String(item.id) === String(id));
    if (!ponto) return;

    if (confirm(`Tem certeza de que deseja excluir o açude "${ponto.nome}"?`)) {
        acudesDoUsuario = acudesDoUsuario.filter(item => String(item.id) !== String(id));
        descobertas.delete(ponto.chaveExploracao);
        salvarProgresso();
        salvarAcudesUsuarioStorage();
        rebuildPontosExploracao();
        recriarMarcadores();
        preencherTabelaAcudes(buscaAcudes?.value || '', abaCatalogoAtiva);
        atualizarHUD();
        fecharModalInfo();
        mostrarToast(`Açude "${ponto.nome}" removido do mapa.`);
        tocarSom('clique');
    }
}

function exportarAcudesJSON() {
    if (!acudesDoUsuario.length) {
        alert('Você ainda não cadastrou nenhum açude próprio para exportar. Cadastre seu primeiro açude!');
        return;
    }
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(acudesDoUsuario, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `hydropb-meus-acudes-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    desbloquearConquista('compartilhador_hidrico');
    mostrarToast('Arquivo JSON com seus açudes exportado com sucesso! 📦');
    tocarSom('conquista');
}

function importarAcudesJSON(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importados = JSON.parse(e.target.result);
            if (!Array.isArray(importados)) {
                alert('O arquivo selecionado não contém uma lista válida de açudes.');
                return;
            }

            let adicionados = 0;
            importados.forEach(item => {
                if (item.nome && item.municipio && item.x && item.y) {
                    const id = 'usuario-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
                    acudesDoUsuario.push({
                        ...item,
                        id: id,
                        chaveExploracao: id,
                        categoria: 'Açude da Comunidade',
                        criadoPorUsuario: true
                    });
                    adicionados++;
                }
            });

            if (adicionados > 0) {
                salvarAcudesUsuarioStorage();
                rebuildPontosExploracao();
                recriarMarcadores();
                preencherTabelaAcudes(buscaAcudes?.value || '', abaCatalogoAtiva);
                atualizarHUD();
                desbloquearConquista('engenheiro_hidrico');
                mostrarToast(`${adicionados} açude(s) importado(s) com sucesso! 📥`);
                tocarSom('conquista');
            } else {
                alert('Nenhum açude válido foi encontrado no arquivo.');
            }
        } catch (err) {
            alert('Erro ao processar arquivo JSON: ' + err.message);
        }
    };
    reader.readAsText(file);
}

// --- MODO SELEÇÃO INTERATIVA NO MAPA ---
function iniciarSelecaoNoMapa() {
    fecharModal('modalCriarAcude');
    modoSelecaoAtivo = true;
    document.body.classList.add('modo-selecao-mapa');
    const banner = document.getElementById('banner-modo-selecao');
    if (banner) banner.style.display = 'block';
    mostrarToast('🎯 Modo de Mira Ativo! Clique no ponto desejado do mapa.');
    tocarSom('clique');
}

function cancelarSelecaoNoMapa() {
    modoSelecaoAtivo = false;
    document.body.classList.remove('modo-selecao-mapa');
    const banner = document.getElementById('banner-modo-selecao');
    if (banner) banner.style.display = 'none';
    abrirModal('modalCriarAcude');
}

function finalizarSelecaoNoMapa(x, y) {
    modoSelecaoAtivo = false;
    document.body.classList.remove('modo-selecao-mapa');
    const banner = document.getElementById('banner-modo-selecao');
    if (banner) banner.style.display = 'none';

    document.getElementById('acude-x').value = x;
    document.getElementById('acude-y').value = y;
    abrirModal('modalCriarAcude');
    tocarSom('gota');
    mostrarToast(`Coordenadas fixadas: (${x}, ${y})!`);
}

mapa.addEventListener('click', (e) => {
    if (!modoSelecaoAtivo) return;
    const rect = mapa.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) / zoomLevel;
    const clickY = (e.clientY - rect.top) / zoomLevel;
    const clampedX = Math.round(Math.max(50, Math.min(larguraMapa - 50, clickX)));
    const clampedY = Math.round(Math.max(50, Math.min(alturaMapa - 50, clickY)));
    finalizarSelecaoNoMapa(clampedX, clampedY);
});

// --- ZOOM DINÂMICO NO MAPA ---
function definirZoom(novoZoom) {
    const anterior = zoomLevel;
    zoomLevel = Math.max(minZoom, Math.min(maxZoom, novoZoom));
    if (zoomLevel !== anterior) {
        atualizarCamera();
        const btnReset = document.getElementById('btn-zoom-reset');
        if (btnReset) btnReset.textContent = `${Math.round(zoomLevel * 100)}%`;
        if (zoomLevel <= 0.45) {
            desbloquearConquista('visao_panoramica');
        }
    }
}

document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
    definirZoom(zoomLevel + 0.15);
    tocarSom('clique');
});

document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    definirZoom(zoomLevel - 0.15);
    tocarSom('clique');
});

document.getElementById('btn-zoom-reset')?.addEventListener('click', () => {
    definirZoom(1.0);
    tocarSom('clique');
});

// Roda do mouse no mapa
camera.addEventListener('wheel', (e) => {
    if (jogoAtivo && !jogoPausado) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.1 : -0.1;
        definirZoom(zoomLevel + delta);
    }
}, { passive: false });

// --- MODO TURBO ---
function alternarTurbo(forcarEstado = null) {
    turboAtivo = forcarEstado !== null ? forcarEstado : !turboAtivo;
    velocidade = turboAtivo ? velocidadeBase * 2 : velocidadeBase;

    const btnTurbo = document.getElementById('btn-turbo');
    if (btnTurbo) btnTurbo.classList.toggle('ativo', turboAtivo);
    nonequinho.classList.toggle('turbo-ativo', turboAtivo);

    if (turboAtivo) {
        tocarSom('turbo');
        desbloquearConquista('expedicao_relampago');
        mostrarToast('⚡ MODO TURBO ATIVADO! (Velocidade 2x)');
    }
}

document.getElementById('btn-turbo')?.addEventListener('click', () => alternarTurbo());
document.getElementById('btn-som')?.addEventListener('click', alternarSom);

// --- RADAR / MINI-MAPA ---
function atualizarMinimapa() {
    const playerDot = document.getElementById('minimapa-player');
    const missaoDot = document.getElementById('minimapa-missao');
    const viewportBox = document.getElementById('minimapa-viewport');
    const container = document.getElementById('minimapa-container');
    if (!playerDot || container?.classList.contains('oculto')) return;

    const percX = (posX / larguraMapa) * 100;
    const percY = (posY / alturaMapa) * 100;
    playerDot.style.left = `${percX}%`;
    playerDot.style.top = `${percY}%`;

    if (missaoAtual && missaoDot) {
        missaoDot.style.display = 'block';
        missaoDot.style.left = `${(missaoAtual.x / larguraMapa) * 100}%`;
        missaoDot.style.top = `${(missaoAtual.y / alturaMapa) * 100}%`;
    } else if (missaoDot) {
        missaoDot.style.display = 'none';
    }

    if (viewportBox) {
        const camW = camera.clientWidth / zoomLevel;
        const camH = camera.clientHeight / zoomLevel;
        const boxLeft = Math.max(0, ((posX - camW / 2) / larguraMapa) * 100);
        const boxTop = Math.max(0, ((posY - camH / 2) / alturaMapa) * 100);
        const boxWidth = Math.min(100 - boxLeft, (camW / larguraMapa) * 100);
        const boxHeight = Math.min(100 - boxTop, (camH / alturaMapa) * 100);

        viewportBox.style.left = `${boxLeft}%`;
        viewportBox.style.top = `${boxTop}%`;
        viewportBox.style.width = `${boxWidth}%`;
        viewportBox.style.height = `${boxHeight}%`;
    }
}

function alternarMinimapa() {
    const container = document.getElementById('minimapa-container');
    if (!container) return;
    const oculto = container.classList.toggle('oculto');
    mostrarToast(oculto ? 'Radar ocultado.' : 'Radar da Paraíba exibido! 🗺️');
    tocarSom('clique');
}

document.getElementById('btn-minimapa-toggle')?.addEventListener('click', alternarMinimapa);

// Clique no Minimapa para viajar rápido pelo estado
document.getElementById('minimapa')?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) / rect.width;
    const clickY = (e.clientY - rect.top) / rect.height;
    posX = Math.round(clickX * larguraMapa);
    posY = Math.round(clickY * alturaMapa);
    atualizarPersonagem();
    atualizarCamera();
    verificarProximidade();
    tocarSom('teleporte');
    mostrarToast('Navegou pelo Radar da Paraíba! 🧭');
});

// --- BÚSSOLA / GUIA DA MISSÃO ---
function atualizarBussola() {
    const ponteiro = document.getElementById('bussola-ponteiro');
    if (!ponteiro || !missaoAtual) return;

    const dx = missaoAtual.x - posX;
    const dy = missaoAtual.y - posY;
    const anguloRad = Math.atan2(dy, dx);
    const anguloGraus = anguloRad * (180 / Math.PI) - 90;
    ponteiro.style.transform = `rotate(${anguloGraus}deg)`;
}

function focarMissao() {
    if (!missaoAtual) return;
    posX = missaoAtual.x;
    posY = missaoAtual.y;
    atualizarPersonagem();
    atualizarCamera();
    verificarProximidade();
    tocarSom('teleporte');
    mostrarToast(`Câmera centralizada na missão: ${missaoAtual.nome}! 🧭`);
}

document.getElementById('btn-focar-missao')?.addEventListener('click', focarMissao);
document.getElementById('bussola-guia')?.addEventListener('click', focarMissao);

// --- VIAGEM RÁPIDA (FAST TRAVEL) ---
function viajarParaPonto(x, y, nome) {
    posX = x;
    posY = y;
    atualizarPersonagem();
    atualizarCamera();
    verificarProximidade();
    fecharTodosOsModais();
    tocarSom('teleporte');
    mostrarToast(`Viajou rapidamente até ${nome}! 🚀`);
}

// --- MARCADORES NO MAPA ---
function recriarMarcadores() {
    document.querySelectorAll('.marcador, .marcador-acude').forEach(el => el.remove());
    criarMarcadores();
}

function criarMarcadores() {
    pontosExploracao.forEach(ponto => {
        const el = document.createElement('div');
        const eBacia = ponto.categoria === 'Bacia hidrográfica';
        const eUsuario = Boolean(ponto.criadoPorUsuario);

        if (eUsuario) {
            el.className = 'marcador-usuario';
            el.dataset.tipo = 'usuario';
            el.style.setProperty('--cor-usuario', ponto.cor || '#ffd600');
            el.innerHTML = `<span class="marcador-usuario-icone">${ponto.icone || '💧'}</span>`;
        } else if (eBacia) {
            el.className = 'marcador';
            el.dataset.tipo = 'bacias';
        } else {
            el.className = 'marcador-acude';
            el.dataset.tipo = 'acudes';
        }

        el.dataset.chave = ponto.chaveExploracao;
        el.style.left = `${ponto.x}px`;
        el.style.top = `${ponto.y}px`;
        el.title = `${ponto.categoria}: ${ponto.nome}`;
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', el.title);

        if (descobertas.has(ponto.chaveExploracao)) {
            el.classList.add('descoberto');
        }

        const tipoPonto = eUsuario ? 'usuario' : (eBacia ? 'bacias' : 'acudes');
        if (!filtrosAtivos[tipoPonto]) {
            el.classList.add('ponto-oculto');
        }

        mapa.appendChild(el);
    });

    atualizarDestaqueMissao();
}

// --- TABELA E ABAS DO CATÁLOGO DE AÇUDES ---
function mudarAbaCatalogo(aba) {
    abaCatalogoAtiva = aba;
    ['todos', 'oficiais', 'usuario'].forEach(nome => {
        document.getElementById(`aba-acudes-${nome}`)?.classList.toggle('ativa', nome === aba);
    });
    preencherTabelaAcudes(buscaAcudes?.value || '', abaCatalogoAtiva);
    tocarSom('clique');
}

function preencherTabelaAcudes(termo = '', aba = abaCatalogoAtiva) {
    const tbody = document.getElementById('tabela-acudes-body');
    if (!tbody) return;

    const contMeusAcudes = document.getElementById('cont-meus-acudes-aba');
    if (contMeusAcudes) contMeusAcudes.textContent = String(acudesDoUsuario.length);

    const busca = termo.trim().toLocaleLowerCase('pt-BR');
    let listaBase = [...acudesELagos, ...acudesDoUsuario];

    if (aba === 'oficiais') {
        listaBase = acudesELagos;
    } else if (aba === 'usuario') {
        listaBase = acudesDoUsuario;
    }

    const resultados = listaBase.filter(item =>
        [item.municipio, item.nome, item.capacidade, item.tipo].some(valor =>
            String(valor || '').toLocaleLowerCase('pt-BR').includes(busca)
        )
    );

    tbody.replaceChildren();

    if (!resultados.length) {
        const trVazio = document.createElement('tr');
        trVazio.innerHTML = `
            <td colspan="4" style="text-align: center; padding: 24px; color: #5a7d8c;">
                ${aba === 'usuario' ? 'Você ainda não cadastrou nenhum açude próprio. Clique no botão "➕ Novo Açude" para cadastrar!' : 'Nenhum açude encontrado para esta busca.'}
            </td>
        `;
        tbody.appendChild(trVazio);
    } else {
        resultados.forEach(item => {
            const tr = document.createElement('tr');

            // Município
            const tdMun = document.createElement('td');
            tdMun.textContent = item.municipio || 'Não informado';

            // Nome + Badge
            const tdNome = document.createElement('td');
            tdNome.innerHTML = `<strong>${item.nome}</strong>`;
            if (item.criadoPorUsuario) {
                tdNome.innerHTML += `<span class="badge-usuario">✨ Seu</span>`;
            }

            // Capacidade
            const tdCap = document.createElement('td');
            tdCap.textContent = item.capacidade || 'Não informada';

            // Ações
            const tdAcoes = document.createElement('td');
            tdAcoes.className = 'acoes-coluna';

            const btnViajar = document.createElement('button');
            btnViajar.type = 'button';
            btnViajar.className = 'btn-acao-tabela btn-viajar';
            btnViajar.textContent = '🚀 Viajar';
            btnViajar.title = 'Teleportar o explorador até este açude';
            btnViajar.onclick = () => viajarParaPonto(item.x, item.y, item.nome);
            tdAcoes.appendChild(btnViajar);

            if (item.criadoPorUsuario) {
                const btnEditar = document.createElement('button');
                btnEditar.type = 'button';
                btnEditar.className = 'btn-acao-tabela btn-editar-sm';
                btnEditar.textContent = '✏️';
                btnEditar.title = 'Editar este açude';
                btnEditar.onclick = () => editarAcudeUsuario(item.id);
                tdAcoes.appendChild(btnEditar);

                const btnExcluir = document.createElement('button');
                btnExcluir.type = 'button';
                btnExcluir.className = 'btn-acao-tabela btn-excluir-sm';
                btnExcluir.textContent = '🗑️';
                btnExcluir.title = 'Excluir este açude';
                btnExcluir.onclick = () => excluirAcudeUsuario(item.id);
                tdAcoes.appendChild(btnExcluir);
            }

            tr.append(tdMun, tdNome, tdCap, tdAcoes);
            tbody.appendChild(tr);
        });
    }

    if (contadorTabela) {
        contadorTabela.textContent = `${resultados.length} de ${listaBase.length} açudes encontrados`;
    }
}

buscaAcudes?.addEventListener('input', event => preencherTabelaAcudes(event.target.value, abaCatalogoAtiva));

// --- RESTAURAÇÃO E SALVAMENTO DE PROGRESSO ---
function restaurarProgresso() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveProgresso) || '[]');
        if (Array.isArray(salvo)) salvo.forEach(chave => descobertas.add(chave));
    } catch (erro) {
        console.warn('Não foi possível recuperar o progresso.', erro);
    }
    carregarAcudesUsuario();
    carregarConquistas();
    rebuildPontosExploracao();
}

function salvarProgresso() {
    try {
        localStorage.setItem(chaveProgresso, JSON.stringify([...descobertas]));
    } catch (erro) {
        console.warn('Não foi possível salvar o progresso.', erro);
    }
}

function iniciarJogo() {
    if (jogoAtivo) return;
    restaurarProgresso();
    telaInicial.style.display = 'none';
    jogoAtivo = true;
    criarMarcadores();
    preencherTabelaAcudes();
    renderizarConquistas();
    atualizarPersonagem();
    atualizarHUD();
    definirNovaMissao();
    atualizarCamera();
    tocarSom('gota');
    requestAnimationFrame(loopJogo);
}

btnIniciar.addEventListener('click', iniciarJogo);

// --- HUD, MISSÕES E PROGRESSO ---
function atualizarHUD() {
    const total = pontosExploracao.length;
    const vistas = descobertas.size;
    const percentual = total ? (vistas / total) * 100 : 0;
    const baciasVisitadas = baciasHidrograficas.filter(item => descobertas.has(item.chaveExploracao)).length;

    contadorExploracao.textContent = `${vistas} / ${total}`;
    progressoExploracao.style.width = `${percentual}%`;

    let nivel = 'Explorador iniciante';
    if (percentual >= 100) nivel = 'Guardião das águas';
    else if (percentual >= 50) nivel = 'Cartógrafo das bacias';
    else if (baciasVisitadas >= 5 || percentual >= 20) nivel = 'Navegador da Paraíba';
    nivelExplorador.textContent = nivel;

    // Conquistas por exploração
    if (vistas >= 1) desbloquearConquista('primeira_gota');
    if (vistas >= 5) desbloquearConquista('cartografo_sertao');
    if (baciasVisitadas >= 11) desbloquearConquista('mestre_bacias');
}

function definirNovaMissao() {
    const baciasPendentes = baciasHidrograficas.filter(item => !descobertas.has(item.chaveExploracao));
    const candidatos = baciasPendentes.length
        ? baciasPendentes
        : pontosExploracao.filter(item => !descobertas.has(item.chaveExploracao));

    if (!candidatos.length) {
        missaoAtual = null;
        atualizarDestaqueMissao();
        missaoTitulo.textContent = 'Mapa completamente explorado!';
        missaoTexto.textContent = 'Você conheceu todos os pontos cadastrados no HydroPB.';
        btnNovaMissao.textContent = 'Expedição concluída';
        btnNovaMissao.disabled = true;
        return;
    }

    missaoAtual = candidatos[Math.floor(Math.random() * candidatos.length)];
    atualizarDestaqueMissao();
    missaoTitulo.textContent = missaoAtual.nome;
    missaoTexto.textContent = `Missão: encontre este(a) ${missaoAtual.categoria.toLocaleLowerCase()}.`;
    btnNovaMissao.textContent = 'Trocar destino';
    btnNovaMissao.disabled = false;
    atualizarBussola();
    atualizarMinimapa();
}

function atualizarDestaqueMissao() {
    document.querySelectorAll('.destino').forEach(elemento => elemento.classList.remove('destino'));
    if (missaoAtual) {
        document.querySelector(`[data-chave="${missaoAtual.chaveExploracao}"]`)?.classList.add('destino');
    }
}

function atualizarDistanciaMissao() {
    if (!missaoAtual) return;
    const distancia = Math.round(Math.hypot(posX - missaoAtual.x, posY - missaoAtual.y));
    missaoTexto.textContent = `Missão: ${distancia.toLocaleString('pt-BR')} km cartográficos de distância.`;
    atualizarBussola();
}

btnNovaMissao.addEventListener('click', () => {
    definirNovaMissao();
    tocarSom('clique');
});

function mostrarToast(mensagem) {
    if (!toast) return;
    toast.textContent = mensagem;
    toast.classList.add('visivel');
    clearTimeout(tempoToast);
    tempoToast = setTimeout(() => toast.classList.remove('visivel'), 3800);
}

function registrarDescoberta(ponto) {
    if (descobertas.has(ponto.chaveExploracao)) return;
    descobertas.add(ponto.chaveExploracao);
    salvarProgresso();
    document.querySelector(`[data-chave="${ponto.chaveExploracao}"]`)?.classList.add('descoberto');
    atualizarHUD();
    tocarSom('gota');
    mostrarToast(`Nova descoberta registrada: ${ponto.nome} 💧`);

    if (missaoAtual?.chaveExploracao === ponto.chaveExploracao) {
        totalMissoesConcluidas++;
        if (totalMissoesConcluidas >= 3) {
            desbloquearConquista('navegador_pb');
        }
        missaoTexto.textContent = 'Destino encontrado! Uma nova rota foi traçada.';
        setTimeout(definirNovaMissao, 850);
    }
}

// --- CONTROLES DE TECLADO ---
window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const key = e.key.toLowerCase();

    if (teclas.hasOwnProperty(key)) {
        teclas[key] = true;
        e.preventDefault();
    }
    if (teclas.hasOwnProperty(e.key)) {
        teclas[e.key] = true;
        e.preventDefault();
    }
    if (e.key === 'Shift') {
        alternarTurbo(true);
    }
    if ((key === 'e' || key === 'enter') && elementoAtual && modalInfo.style.display !== 'flex') {
        abrirInformacoes();
    }
    if (key === 'escape') {
        if (modoSelecaoAtivo) {
            cancelarSelecaoNoMapa();
        } else {
            fecharTodosOsModais();
        }
    }
    if (key === '+' || key === '=') {
        definirZoom(zoomLevel + 0.15);
    }
    if (key === '-' || key === '_') {
        definirZoom(zoomLevel - 0.15);
    }
    if (key === '0') {
        definirZoom(1.0);
    }
});

window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (teclas.hasOwnProperty(key)) teclas[key] = false;
    if (teclas.hasOwnProperty(e.key)) teclas[e.key] = false;
    if (e.key === 'Shift') {
        alternarTurbo(false);
    }
});

window.addEventListener('blur', () => {
    Object.keys(teclas).forEach(tecla => teclas[tecla] = false);
    joystickAtivo = false;
    joystickVector = { x: 0, y: 0 };
    alternarTurbo(false);
});

// --- JOYSTICK VIRTUAL ---
joystickZone.addEventListener('pointerdown', (e) => {
    joystickAtivo = true;
    joystickPointerId = e.pointerId;
    joystickZone.setPointerCapture(e.pointerId);
    atualizarJoystick(e);
});

joystickZone.addEventListener('pointermove', (e) => {
    if (joystickAtivo && e.pointerId === joystickPointerId) atualizarJoystick(e);
});

function soltarJoystick(e) {
    if (e.pointerId !== joystickPointerId) return;
    joystickAtivo = false;
    joystickVector = { x: 0, y: 0 };
    joystickStick.style.transform = 'translate(-50%, -50%)';
    try { joystickZone.releasePointerCapture(e.pointerId); } catch (erro) {}
}

joystickZone.addEventListener('pointerup', soltarJoystick);
joystickZone.addEventListener('pointercancel', soltarJoystick);

function atualizarJoystick(e) {
    const rect = joystickZone.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;
    let dx = e.clientX - centroX;
    let dy = e.clientY - centroY;
    const raioLimite = rect.width / 2;
    const distancia = Math.hypot(dx, dy);

    if (distancia > raioLimite) {
        dx = (dx / distancia) * raioLimite;
        dy = (dy / distancia) * raioLimite;
    }

    joystickStick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    joystickVector = { x: dx / raioLimite, y: dy / raioLimite };
}

// --- LOOP DO JOGO ---
function loopJogo(tempoAtual) {
    const delta = Math.min((tempoAtual - ultimaAtualizacao) / 1000 || 0, 0.04);
    ultimaAtualizacao = tempoAtual;

    if (jogoAtivo && !jogoPausado) {
        let dx = 0;
        let dy = 0;
        if (teclas.w || teclas.ArrowUp) dy -= 1;
        if (teclas.s || teclas.ArrowDown) dy += 1;
        if (teclas.a || teclas.ArrowLeft) dx -= 1;
        if (teclas.d || teclas.ArrowRight) dx += 1;

        if (dx !== 0 && dy !== 0) {
            dx *= Math.SQRT1_2;
            dy *= Math.SQRT1_2;
        }
        if (joystickAtivo) ({ x: dx, y: dy } = joystickVector);

        posX += dx * velocidade * delta;
        posY += dy * velocidade * delta;
        posX = Math.max(15, Math.min(larguraMapa - 15, posX));
        posY = Math.max(15, Math.min(alturaMapa - 15, posY));

        atualizarPersonagem(dx, dy);
        atualizarCamera();
        verificarProximidade();
        atualizarDistanciaMissao();
    }
    requestAnimationFrame(loopJogo);
}

function atualizarPersonagem(dx = 0, dy = 0) {
    nonequinho.style.left = `${posX}px`;
    nonequinho.style.top = `${posY}px`;
    const estaEmMovimento = Math.hypot(dx, dy) > 0.01;
    nonequinho.classList.toggle('em-movimento', estaEmMovimento);
}

function atualizarCamera() {
    const camWidth = camera.clientWidth;
    const camHeight = camera.clientHeight;

    const scaledMapWidth = larguraMapa * zoomLevel;
    const scaledMapHeight = alturaMapa * zoomLevel;

    let mapTranslateX = camWidth / 2 - posX * zoomLevel;
    let mapTranslateY = camHeight / 2 - posY * zoomLevel;

    if (scaledMapWidth <= camWidth) {
        mapTranslateX = (camWidth - scaledMapWidth) / 2;
    } else {
        const minX = camWidth - scaledMapWidth;
        const maxX = 0;
        mapTranslateX = Math.max(minX, Math.min(maxX, mapTranslateX));
    }

    if (scaledMapHeight <= camHeight) {
        mapTranslateY = (camHeight - scaledMapHeight) / 2;
    } else {
        const minY = camHeight - scaledMapHeight;
        const maxY = 0;
        mapTranslateY = Math.max(minY, Math.min(maxY, mapTranslateY));
    }

    mapa.style.transformOrigin = '0 0';
    mapa.style.transform = `translate(${mapTranslateX}px, ${mapTranslateY}px) scale(${zoomLevel})`;

    atualizarMinimapa();
}

window.addEventListener('resize', atualizarCamera);

// --- PROXIMIDADE E INSPEÇÃO ---
function verificarProximidade() {
    let proximo = null;
    let menorDistancia = Infinity;
    for (const ponto of pontosExploracao) {
        // Se a categoria do ponto estiver oculta pelo filtro, não inspeciona
        const tipoPonto = ponto.criadoPorUsuario ? 'usuario' : (ponto.categoria === 'Bacia hidrográfica' ? 'bacias' : 'acudes');
        if (!filtrosAtivos[tipoPonto]) continue;

        const distancia = Math.hypot(posX - ponto.x, posY - ponto.y);
        if (distancia < distanciaInteracao && distancia < menorDistancia) {
            proximo = ponto;
            menorDistancia = distancia;
        }
    }
    elementoAtual = proximo;

    if (elementoAtual) {
        btnInspecionar.style.display = 'flex';
        btnInspecionar.innerHTML = `<span aria-hidden="true">🔍</span> Inspecionar`;
        textoProximidade.textContent = `${elementoAtual.categoria}: ${elementoAtual.nome}`;
        statusProximidade.classList.add('visivel');
    } else {
        btnInspecionar.style.display = 'none';
        statusProximidade.classList.remove('visivel');
    }
}

function criarEtiqueta(texto) {
    const etiqueta = document.createElement('span');
    etiqueta.textContent = texto;
    modalMeta.appendChild(etiqueta);
}

function abrirInformacoes() {
    if (!elementoAtual) return;
    const ponto = elementoAtual;
    registrarDescoberta(ponto);
    modalTitulo.textContent = ponto.nome;
    modalMeta.replaceChildren();

    criarEtiqueta(ponto.categoria);
    if (ponto.municipio) criarEtiqueta(ponto.municipio);
    if (ponto.criadoPorUsuario) criarEtiqueta('✨ Criado por Você');

    if (ponto.imagem) {
        modalImagem.src = ponto.imagem.startsWith('data:') || ponto.imagem.startsWith('http')
            ? ponto.imagem
            : `assets/${ponto.imagem}`;
        modalImagem.alt = `Imagem: ${ponto.nome}`;
        modalImagem.style.display = 'block';
    } else {
        modalImagem.removeAttribute('src');
        modalImagem.style.display = 'none';
    }

    modalDescricao.replaceChildren();
    if (ponto.descricao) {
        const paragrafo = document.createElement('p');
        paragrafo.textContent = ponto.descricao;
        modalDescricao.appendChild(paragrafo);
    }

    if (ponto.tipo || ponto.capacidade) {
        [['Tipo', ponto.tipo || 'Açude'], ['Capacidade', ponto.capacidade || 'Não informada'], ['Localização', `X: ${ponto.x}, Y: ${ponto.y}`]]
            .forEach(([rotulo, valor]) => {
                const paragrafo = document.createElement('p');
                const negrito = document.createElement('strong');
                negrito.textContent = `${rotulo}: `;
                paragrafo.append(negrito, valor);
                modalDescricao.appendChild(paragrafo);
            });
    }

    // Ações dinâmicas no modal de informações
    const acoesContainer = document.getElementById('modal-info-acoes');
    if (acoesContainer) {
        acoesContainer.replaceChildren();
        if (ponto.criadoPorUsuario) {
            acoesContainer.style.display = 'flex';

            const btnEditar = document.createElement('button');
            btnEditar.className = 'btn-info-editar';
            btnEditar.innerHTML = '✏️ Editar Açude';
            btnEditar.onclick = () => {
                fecharModalInfo();
                editarAcudeUsuario(ponto.id);
            };

            const btnExcluir = document.createElement('button');
            btnExcluir.className = 'btn-info-excluir';
            btnExcluir.innerHTML = '🗑️ Excluir';
            btnExcluir.onclick = () => excluirAcudeUsuario(ponto.id);

            acoesContainer.append(btnEditar, btnExcluir);
        } else {
            acoesContainer.style.display = 'none';
        }
    }

    jogoPausado = true;
    modalInfo.style.display = 'flex';
    btnFecharModal.focus();
    tocarSom('gota');
}

btnInspecionar.addEventListener('click', abrirInformacoes);

function fecharModalInfo() {
    modalInfo.style.display = 'none';
    jogoPausado = false;
}

btnFecharModal.addEventListener('click', fecharModalInfo);
modalInfo.addEventListener('click', event => {
    if (event.target === modalInfo) fecharModalInfo();
});
modalImagem.addEventListener('error', () => modalImagem.style.display = 'none');

// --- MENU E FILTROS ---
function toggleMenu() {
    const menu = document.getElementById('botoesSecundarios');
    const aberto = menu.style.display === 'flex';
    menu.style.display = aberto ? 'none' : 'flex';
    document.getElementById('btnPrincipal').setAttribute('aria-expanded', String(!aberto));
    tocarSom('clique');
}

function alternarPainelFiltros() {
    const painel = document.getElementById('painel-filtros');
    const aberto = painel.classList.toggle('aberto');
    document.getElementById('btn-filtros').setAttribute('aria-expanded', String(aberto));
    tocarSom('clique');
}

function alternarFiltro(tipo) {
    filtrosAtivos[tipo] = !filtrosAtivos[tipo];
    const ativo = filtrosAtivos[tipo];
    document.querySelectorAll(`[data-tipo="${tipo}"]`).forEach(marcador => {
        marcador.classList.toggle('ponto-oculto', !ativo);
    });
    const botao = document.getElementById(`filtro-${tipo}`);
    if (botao) {
        botao.classList.toggle('ativo', ativo);
        botao.setAttribute('aria-pressed', String(ativo));
    }
    tocarSom('clique');
    const rotulo = tipo === 'bacias' ? 'Bacias' : (tipo === 'acudes' ? 'Açudes oficiais' : 'Meus Açudes');
    mostrarToast(ativo ? `${rotulo} visíveis no mapa.` : `${rotulo} ocultos no mapa.`);
}

function abrirModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.style.display = 'flex';
    jogoPausado = true;
    tocarSom('clique');

    if (id === 'modalAcudes') {
        buscaAcudes?.focus();
        preencherTabelaAcudes(buscaAcudes?.value || '', abaCatalogoAtiva);
    } else if (id === 'modalConquistas') {
        renderizarConquistas();
    }
}

function fecharModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.style.display = 'none';
    jogoPausado = false;
    tocarSom('clique');
}

function fecharTodosOsModais() {
    const algumAberto = modalInfo.style.display === 'flex' || [...document.querySelectorAll('.modal-catalogo')]
        .some(modal => modal.style.display === 'flex');
    if (!algumAberto) return;
    modalInfo.style.display = 'none';
    document.querySelectorAll('.modal-catalogo').forEach(modal => modal.style.display = 'none');
    jogoPausado = false;
}
