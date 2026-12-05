// =====================================
// TRACE — BODY + DISTANCE
// Webcam + PoseNet + Arduino
// =====================================

let camera;
let poseNet;
let poses = [];
let nivelVertical = 0.1;

let particulas = [];
let totalParticulas = 700;

// Pontos do corpo detetados pela webcam
let corpo = {
  centro: null,
  esquerda: null,
  direita: null
};

let velocidadeCorpo = 0;
let velocidadeSuave = 0;

// Arduino / sensor
let porta;
let distancia = 0;
let intensidadeSensor = 0;
let intensidadeSuave = 0;
let bufferSerial = "";
let serialLigado = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);

  // Webcam
  camera = createCapture(VIDEO);
  camera.size(640, 480);
  camera.hide();

  // Criar partículas
  for (let i = 0; i < totalParticulas; i++) {
    particulas.push(new Particula(i % 3));
  }

  // Reconhecimento corporal
  poseNet = ml5.poseNet(camera, () => {
    console.log("TRACE: reconhecimento corporal ativo");
  });

  poseNet.on("pose", function(resultados) {
    poses = resultados;
    atualizarPontosDoCorpo();
  });

  // Botão para ligar o Arduino
  let botao = createButton("CONECTAR ARDUINO");
  botao.position(20, 20);
  botao.style("background", "black");
  botao.style("color", "white");
  botao.style("border", "1px solid white");
  botao.style("padding", "10px 15px");
  botao.style("font-family", "monospace");
  botao.style("cursor", "pointer");
  botao.mousePressed(conectarArduino);
}

function draw() {
  // Fundo com rastos
  background(0, 28);

  // Suavizar os valores
  velocidadeSuave = lerp(
    velocidadeSuave,
    velocidadeCorpo,
    0.22
  );

  intensidadeSuave = lerp(
    intensidadeSuave,
    intensidadeSensor,
    0.12
  );

  blendMode(SCREEN);

  // Atualizar e desenhar partículas
  for (let p of particulas) {
    p.atualizar();
    p.mostrar();
  }

  blendMode(BLEND);

  // Informação discreta
  noStroke();
  fill(255, 130);
  textFont("monospace");
  textSize(11);

  let estado = serialLigado ? "ARDUINO: ON" : "ARDUINO: OFF";
  text(estado, 20, height - 42);

  let leitura = distancia > 0
    ? round(distancia) + " cm"
    : "SEM LEITURA";

  text("DISTANCIA: " + leitura, 20, height - 26);
}

// =====================================
// RECONHECIMENTO DO CORPO
// =====================================

function atualizarPontosDoCorpo() {
  if (poses.length === 0) {
    corpo.centro = null;
    corpo.esquerda = null;
    corpo.direita = null;
    velocidadeCorpo = 0;
    return;
  }

  let pose = poses[0].pose;

  let novoCentro = pontoValido(pose.leftShoulder) &&
                   pontoValido(pose.rightShoulder)
    ? {
        x: (pose.leftShoulder.x + pose.rightShoulder.x) / 2,
        y: (pose.leftShoulder.y + pose.rightShoulder.y) / 2
      }
    : pontoValido(pose.nose)
      ? { x: pose.nose.x, y: pose.nose.y }
      : null;

  let novaEsquerda = pontoValido(pose.leftWrist)
    ? { x: pose.leftWrist.x, y: pose.leftWrist.y }
    : null;

  let novaDireita = pontoValido(pose.rightWrist)
    ? { x: pose.rightWrist.x, y: pose.rightWrist.y }
    : null;

  let centroConvertido = converterPonto(novoCentro);
  let esquerdaConvertida = converterPonto(novaEsquerda);
  let direitaConvertida = converterPonto(novaDireita);

  // Calcular a velocidade do movimento entre deteções
  let movimento = 0;
  let pontosComparados = 0;

  movimento += calcularMovimento(corpo.centro, centroConvertido);
  if (corpo.centro && centroConvertido) pontosComparados++;

  movimento += calcularMovimento(corpo.esquerda, esquerdaConvertida);
  if (corpo.esquerda && esquerdaConvertida) pontosComparados++;

  movimento += calcularMovimento(corpo.direita, direitaConvertida);
  if (corpo.direita && direitaConvertida) pontosComparados++;

  if (pontosComparados > 0) {
    velocidadeCorpo = constrain(
      (movimento / pontosComparados) * 1.15,
      0,
      100
    );
  }

  corpo.centro = suavizarPonto(corpo.centro, centroConvertido);
  corpo.esquerda = suavizarPonto(corpo.esquerda, esquerdaConvertida);
  corpo.direita = suavizarPonto(corpo.direita, direitaConvertida);
}

function pontoValido(ponto) {
  return ponto && ponto.confidence > 0.2;
}

function converterPonto(ponto) {
  if (!ponto) return null;

  return {
    x: width - map(ponto.x, 0, 640, 0, width),
    y: constrain(
      map(ponto.y, 0, 480, 0, height) - height * nivelVertical,
      24,
      height - 24
    )
  };
}

function suavizarPonto(anterior, atual) {
  if (!atual) return null;
  if (!anterior) return atual;

  let resposta = 0.62;
  return {
    x: lerp(anterior.x, atual.x, resposta),
    y: lerp(anterior.y, atual.y, resposta)
  };
}

function calcularMovimento(anterior, atual) {
  if (!anterior || !atual) return 0;

  return dist(
    anterior.x, anterior.y,
    atual.x, atual.y
  );
}

// =====================================
// LIGAÇÃO AO ARDUINO
// =====================================

async function conectarArduino() {
  if (!("serial" in navigator)) {
    alert("Abre o TRACE no Chrome ou Edge para ligar o Arduino.");
    return;
  }

  try {
    porta = await navigator.serial.requestPort();
    await porta.open({ baudRate: 115200 });

    serialLigado = true;
    lerDadosArduino();

  } catch (erro) {
    console.error("Erro ao ligar o Arduino:", erro);
  }
}

async function lerDadosArduino() {
  const leitor = porta.readable.getReader();
  const descodificador = new TextDecoder();

  try {
    while (true) {
      const { value, done } = await leitor.read();

      if (done) break;

      bufferSerial += descodificador.decode(value, { stream: true });

      let linhas = bufferSerial.split("\n");
      bufferSerial = linhas.pop();

      for (let linha of linhas) {
        let valor = parseFloat(linha.trim());

        if (!isNaN(valor) && valor > 0 && valor < 400) {
          distancia = valor;

          // Perto = intensidade alta
          intensidadeSensor = map(
            constrain(distancia, 40, 250),
            250, 40,
            0, 100
          );
        } else {
          distancia = 0;
          intensidadeSensor = 0;
        }
      }
    }
  } catch (erro) {
    console.error("Erro na leitura série:", erro);
  } finally {
    leitor.releaseLock();
    serialLigado = false;
  }
}

// =====================================
// PARTICULAS
// =====================================

class Particula {
  constructor(grupo) {
    this.grupo = grupo;

    this.x = random(width);
    this.y = random(height);

    this.vx = random(-0.5, 0.5);
    this.vy = random(-0.5, 0.5);

    this.tamanho = random(1, 3);
    this.offset = random(1000);
  }

  atualizar() {
    let alvo = null;

    if (this.grupo === 0) alvo = corpo.centro;
    if (this.grupo === 1) alvo = corpo.esquerda;
    if (this.grupo === 2) alvo = corpo.direita;

    // Se uma mão não for detetada, usar o centro do corpo
    if (!alvo) alvo = corpo.centro;

    if (alvo) {
      let dx = alvo.x - this.x;
      let dy = alvo.y - this.y;

      // A distância do sensor controla a concentração
      let atracao = map(intensidadeSuave, 0, 100, 0.002, 0.018);
      let raio = map(intensidadeSuave, 0, 100, 180, 55);

      let angulo = noise(
        this.x * 0.003,
        this.y * 0.003,
        frameCount * 0.003 + this.offset
      ) * TWO_PI * 2;

      let movimento = map(velocidadeSuave, 0, 100, 0.15, 2.2);
      let energia = map(intensidadeSuave, 0, 100, 0.25, 1.25);

      // Movimento orgânico
      this.vx += dx * atracao;
      this.vy += dy * atracao;

      this.vx += cos(angulo) * movimento * energia;
      this.vy += sin(angulo) * movimento * energia;

      // Pequena dispersão em redor do corpo
      let d = sqrt(dx * dx + dy * dy);

      if (d > raio * 2.6) {
        this.x += dx * 0.038;
        this.y += dy * 0.038;
      }

    } else {
      // Sem pessoa: movimento quase parado
      this.vx *= 0.94;
      this.vy *= 0.94;
    }

    let velocidadeMaxima = map(
      intensidadeSuave,
      0, 100,
      2.2, 12
    );

    this.vx = constrain(this.vx, -velocidadeMaxima, velocidadeMaxima);
    this.vy = constrain(this.vy, -velocidadeMaxima, velocidadeMaxima);

    this.x += this.vx;
    this.y += this.vy;

    this.vx *= 0.96;
    this.vy *= 0.96;

    // Reaparecer do lado oposto ao sair do ecrã
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }

  mostrar() {
    let brilho = map(intensidadeSuave, 0, 100, 100, 245);
    let tamanho = map(intensidadeSuave, 0, 100, 1.2, 3.8);

    noStroke();
    fill(255, brilho * 0.16);
    circle(this.x, this.y, tamanho * 3.2);

    fill(255, brilho);
    circle(this.x, this.y, tamanho);
  }
}

// =====================================

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0);
}