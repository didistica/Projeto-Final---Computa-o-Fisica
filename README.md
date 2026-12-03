# TRACE

> Um objeto que transforma a proximidade do utilizador em movimento de partículas digitais, quando este se aproxima ou afasta, para criar uma experiência visual interativa.

[Fotografia principal do protótipo]

![alt text](Protótipo.png)

**Dupla:** Adriana Gomes · Matilde Ferreira\
**Turma:** TM
**Design de Inovação · Exercício Final de Computação Física · ESELx 2026/27**

---

## a) Conceito / Motivação

O projeto TRACE pretende explorar a relação entre o corpo humano e o ambiente digital, transformando a proximidade física do utilizador numa experiência visual interativa.o objeto destina-se a qualquer pessoa que interaja com a instalação, convidando-a a experimentar como um gesto simples, como aproximar-se ou afastar-se de um sensor, pode transformar uma composição digital.
A intenção é artística e expressiva: criar uma experiência imersiva em que a presença do corpo influencia diretamente o comportamento das partículas projetadas. Quanto mais perto o utilizador estiver, mais concentradas e agitadas se tornam as partículas; quanto mais longe estiver, mais dispersas e lentas ficam. Pretende-se despertar curiosidade e incentivar a exploração através do movimento, mostrando como a presença humana pode deixar uma marca visual, mesmo que temporária, no espaço digital.

## b) Referências
**Referência 1:**
- **Text Rain — Camille Utterback e Romy Achituv (1999)** 

![alt text](REF01jpg.jpg)

https://camilleutterback.com/projects/text-rain/

-> Retirámos desta obra a ideia de transformar a presença e o movimento do corpo numa experiência visual interativa, em que os elementos digitais reagem à pessoa.

**Referência 2:**
- **Airborne Series — Rafael Lozano-Hemmer (2015)**

![alt text](REF02.jpg)

https://www.lozano-hemmer.com/airborne_series.php

-> A forma como a proximidade do público altera o comportamento de elementos visuais, criando movimentos turbulentos quando a pessoa se aproxima e mais tranquilidade quando se afasta.

## c) Inputs / Outputs

### Componentes

| Componente | Quantidade | Função no projeto | Input / Output |
|------------|-----------:|-------------------|----------------|
| Arduino UNO | 1 | Microcontrolador (MCU) | — |
| Sensor Ultrassónico | 1| Mede a distância entre o utilizador e o sensor | Input |
| Computador | 1| Recebe os dados do Arduino e executa a visualização interativa em p5.js | Output/Processamento |
| Projetor\Ecrâ | 1 | Apresenta a animação de partículas gerada pelo computador | Output |
| Fios Jumper | 4| Ligações entre o Arduino e o sensor | — |
| Cabo USB| 1 | Liga o Arduino ao computador | — |

### Ligação ao computador (se existir)

[Apagar esta secção se o projeto não usar o computador.]

| Sentido | O que circula pela porta série | Exemplo |
|---------|--------------------------------|---------|
| Computador → Arduino (input) | Não são enviados dados do computador para o Arduino durante a interação | - |
| Arduino → Computador (output) | Valor da distância detetada pelo sensor, enviado através de Serial.println() | A proximidade do utilizador altera a concentração e a velocidade das partículas no ecrã/projetor.|

> Nota: O Arduino envia valores numéricos de 0 a 100, correspondentes à intensidade calculada a partir da distância medida pelo sensor. O p5.js recebe esses valores e controla a animação.

- **Sketch p5.js:** ](https://github.com/didistica/Projeto-Final---Computa-o-Fisica/tree/main/Visual)
- **GitHub Pages:** [link para a página]

## Esquema do circuito

![alt text](Circuito.png)

| Pino do Arduino | Ligado a |
|-----------------|----------|
| 10 | TRIG do sensor ultrassónico |
| 9 | ECHO do sensor ultrassónico|
| 5V | VCC do sensor |
| GND | GND do sensor|

> Esta tabela assume que utilizaram um sensor HC-SR04 de 4 pinos. Se for outro modelo, as ligações podem ser diferentes.
## d) MCU + Algoritmo

### Como funciona

O Arduino UNO é responsável por receber e processar os dados do sensor de distância. No setup(), inicia a comunicação série com o computador e configura os pinos do sensor. No loop(), envia um sinal ao sensor ultrassónico para medir a distância do utilizador, calcula um valor de intensidade entre 0 e 100 e envia esse valor para o computador através da porta série. O programa em p5.js utiliza esses valores para controlar o movimento das partículas.

**Pseudocódigo:**

INÍCIO

Configurar os pinos do sensor
Iniciar comunicação série

REPETIR:

    Medir a distância do utilizador

    SE a distância for pequena
        Aumentar a intensidade
        Concentrar as partículas
        Aumentar a velocidade
    SENÃO
        Diminuir a intensidade
        Dispersar as partículas
        Diminuir a velocidade

    Enviar o valor de intensidade para o computador

FIM

### Calibração

[Valores lidos no Serial Monitor e limiares escolhidos.]

| Situação | Valor lido |
|----------|-----------:|
| Utilizador afastado (180 cm) | -|
| Utilizador próximo (30 cm) | - |
| **Intervalo de intensidade** | **0-100** |

> O sensor ultrassónico foi testado a diferentes distâncias para verificar a sua resposta à proximidade do utilizador. Os valores obtidos foram utilizados para definir uma escala de intensidade entre 0 e 100, em que valores mais elevados representam uma maior proximidade.

### Código

O código está em [`src/main.cpp`](src/main.cpp) (projeto PlatformIO) e está comentado.

## e) Referências técnicas

[Outros projetos e soluções semelhantes, tutoriais e documentação usados. Para cada um: link + o que foi aproveitado.]

- **[Título do tutorial / projeto](https://link)** — [o que foi aproveitado: circuito, parte do código, biblioteca…]
- **[Título do tutorial / projeto](https://link)** — [o que foi aproveitado]

## Registo do protótipo

[Fotografias do protótipo e vídeo de demonstração (máx. 60 s).]

![Protótipo em uso](media/prototipo-01.jpg)

**Vídeo:** [link para YouTube / Vimeo, ou ficheiro em `media/`]

## Processo

[Dificuldades, iterações e decisões: o que não funcionou à primeira, o que mudou e porquê. Possível articulação com o projeto (com)FORMA.]

- **Iteração 1:** [ ]
- **Iteração 2:** [ ]

## Uso de IA

[Que ferramentas de IA foram usadas (ChatGPT, Claude, Copilot…) e para quê. Indicar que partes do código ou do texto foram geradas ou assistidas. Se não foi usada, escrever «Não foi usada IA».]

---

## Como reproduzir este projeto

1. Clonar o repositório e abri-lo no VSCode com a extensão **PlatformIO** (**PIO Home → Projects → Add Existing**).
2. Montar o circuito segundo o [esquema](#esquema-do-circuito).
3. Ligar o Arduino por USB e fazer **Upload**.
4. Abrir o **Serial Monitor** (9600 baud) para ver os valores lidos.

Guia completo: [Computação Física com Arduino](https://hacktoimprove.com/classes/Recursos/ComputacaoFisicaArduino/)
