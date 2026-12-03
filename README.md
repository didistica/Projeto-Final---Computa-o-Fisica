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

- **Sketch p5.js:** [link para o repositório]
- **GitHub Pages:** [link para a página]

## Esquema do circuito

[Esquema desenhado (Tinkercad, Fritzing ou à mão) e/ou fotografia legível da montagem. Indicar os pinos usados.]

![Esquema do circuito](media/esquema.png)

| Pino do Arduino | Ligado a |
|-----------------|----------|
| [A0] | [sinal do LDR] |
| [13] | [LED] |
| 5V / GND | [alimentação] |

## d) MCU + Algoritmo

### Como funciona

[Explicar a lógica: o que acontece no `setup()` (uma vez) e a cada volta do `loop()`. Pode ser texto, fluxograma ou pseudocódigo.]

```text
SE [condição, ex.: valor do sensor < limiar]
ENTÃO [ação, ex.: liga o LED]
SENÃO [ação, ex.: desliga o LED]
```

### Calibração

[Valores lidos no Serial Monitor e limiares escolhidos.]

| Situação | Valor lido |
|----------|-----------:|
| [ex.: luz ambiente] | [ ] |
| [ex.: sensor tapado] | [ ] |
| **Limiar escolhido** | **[ ]** |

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
