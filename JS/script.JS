// Procura no HTML o elemento que exibirá as letras digitadas.
const resultado = document.getElementById('caixa-de-texto');
// Procura o espaço do HTML onde os botões serão criados.
const teclado = document.getElementById('teclas');
// Guarda se a pessoa já começou a digitar uma sequência de caracteres.
let iniciouDigitacao = false;

// Cada objeto guarda o caractere do botão e o nome da imagem correspondente.
const teclas = [
    { valor: 'A', imagem: 'a.png' },
    { valor: 'B', imagem: 'b.png' },
    { valor: 'C', imagem: 'c.png' },
    { valor: 'D', imagem: 'd.png' },
    { valor: 'E', imagem: 'e.png' },
    { valor: 'F', imagem: 'f.png' },
    { valor: 'G', imagem: 'g.png' },
    { valor: 'H', imagem: 'h.png' },
    { valor: 'I', imagem: 'i.png' },
    { valor: 'J', imagem: 'j.png' },
    { valor: 'K', imagem: 'k.png' },
    { valor: 'L', imagem: 'l.png' },
    { valor: 'M', imagem: 'm.png' },
    { valor: 'N', imagem: 'n.png' },
    { valor: 'O', imagem: 'o.png' },
    { valor: 'P', imagem: 'p.png' },
    { valor: 'Q', imagem: 'q.png' },
    { valor: 'R', imagem: 'r.png' },
    { valor: 'S', imagem: 's.png' },
    { valor: 'T', imagem: 't.png' },
    { valor: 'U', imagem: 'u.png' },
    { valor: 'V', imagem: 'v.png' },
    { valor: 'W', imagem: 'w.png' },
    { valor: 'X', imagem: 'x.png' },
    { valor: 'Y', imagem: 'y.png' },
    { valor: 'Z', imagem: 'z.png' },
    { valor: '.', imagem: 'ponto.png' },
    { valor: ',', imagem: 'virgula.png' },
    { valor: '?', imagem: 'interrogacao.png' },
    { valor: '!', imagem: 'exclamacao.png' },
    { valor: ':', imagem: 'doispontos.png' },
    { valor: ';', imagem: 'pontoevirgula.png' },
    { valor: ' ', imagem: 'espaco.png' }
];

// Percorre os dados e cria um botão para cada letra, sinal ou espaço.
teclas.forEach((tecla) => {
    // Cria um elemento <button> novo.
    const botao = document.createElement('button');
    // Define o tipo para o botão não enviar formulários.
    botao.type = 'button';
    // Define o caractere que será acrescentado ao resultado ao clicar.
    botao.value = tecla.valor;
    // Adiciona a classe usada para identificar e estilizar as teclas.
    botao.classList.add('letra');

    // Cria a imagem que aparecerá dentro do botão.
    const imagem = document.createElement('img');
    // Monta o caminho da imagem dentro da pasta do alfabeto.
    imagem.src = `../ASSETS/ALFABETO/${tecla.imagem}`;
    // Descreve a imagem para leitores de tela.
    imagem.alt = tecla.valor === ' ' ? 'Espaço' : tecla.valor;
    // Mantém o identificador usado no CSS para a imagem do espaço.
    if (tecla.valor === ' ') imagem.id = 'espaco';

    // Coloca a imagem dentro do botão.
    botao.appendChild(imagem);
    // Ao clicar, chama a função que atualiza o texto exibido.
    botao.addEventListener('click', () => Converter(botao));
    // Insere o botão pronto na área do teclado.
    teclado.appendChild(botao);
});

// Restaura a mensagem inicial quando o botão RESET é clicado.
function reset() {
    // Recoloca o texto inicial no resultado.
    resultado.textContent = 'LETRAS DIGITADAS: ';
    // Faz o próximo clique apagar a mensagem inicial.
    iniciouDigitacao = false;
}

// Acrescenta ao resultado o caractere do botão clicado.
function Converter(botao) {
    // No primeiro clique, remove a mensagem inicial.
    if (!iniciouDigitacao) {
        resultado.textContent = '';
        iniciouDigitacao = true;
    }
    // Adiciona o valor da tecla ao final do texto atual.
    resultado.textContent += botao.value;
}

// Liga o botão RESET à função que restaura o resultado.
document.getElementById('resetbtt').addEventListener('click', reset);
