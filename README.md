<div align="center">

# 👽 O Monstro Estranho — Experiência Sci-Fi & Ameaça Galáctica 🌌🛸

**Uma narrativa digital interativa e imersiva de ficção científica que simula o acesso a terminais ultrassecretos da Frota Estelar sob ameaça alienígena.**

[![Versão](https://img.shields.io/badge/versão-1.0.0-8A2BE2?style=for-the-badge&logo=rocket&logoColor=white)](https://github.com/carlosguedes-dev/monstro-estranho)
[![Licença](https://img.shields.io/badge/licença-MIT-00ff88?style=for-the-badge)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Feito com Amor](https://img.shields.io/badge/Feito_com-MUITO_AMOR_❤️-ff0055?style=for-the-badge)](https://github.com/carlosguedes-dev)

---

🔗 **[Acessar o Projeto Ao Vivo / Demonstração Online](https://carlosguedes-dev.github.io/monstro-estranho/)**

---

<p align="center">
  <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop" alt="Banner O Monstro Estranho Sci-Fi" width="80%" style="border-radius: 20px; box-shadow: 0 10px 30px rgba(138, 43, 226, 0.4);">
</p>

</div>

---

## 📖 Sobre o Projeto

**O Monstro Estranho** é uma experiência web narrativa e interativa que transporta o usuário diretamente para os caixilhos e computadores de bordo de uma nave estelar em alerta vermelho. Combinando o encanto do design *Retrô-Futurista (Sci-Fi / Cyberpunk)* com tecnologias web modernas, a página simula a interceptação de relatórios confidenciais, transmissões de emergência e registros visuais de uma ameaça desconhecida nos confins da galáxia.

O projeto se destaca por criar uma atmosfera sensorial profunda. Para isso, utiliza um motor gráfico customizado em **HTML5 Canvas 2D** que renderiza e anima um campo estelar infinito (*Starfield*) de fundo em tempo real, gerando uma imersão de profundidade geométrica a 60 quadros por segundo. A interface de terminal incorpora efeitos visuais inspirados nos clássicos monitores de tubo catódico (**CRT Scanlines**), sombras neon bioluminescentes (roxo espacial e ciano) e elementos de *Glassmorphism* que parecem flutuar no vácuo espacial.

Desenvolvido com foco na excelência da experiência do usuário (UX) e narrativa imersiva (*Storytelling Digital*), o sistema apresenta galerias interativas de dados com suporte a Lightbox modal e contadores estatísticos que se atualizam progressivamente na tela à medida que o comandante (usuário) rola a página para inspecionar os danos na galáxia.

---

## ✨ Principais Funcionalidades

- 🌌 **Motor Starfield em Canvas 2D**: Fundo de estrelas em profundidade e movimento contínuo gerado de forma procedural em JavaScript puro, proporcionando imersão cósmica com alta eficiência computacional.
- 📺 **Estética Retrô-Futurista & Efeito CRT Scanlines**: Sobreposições visuais em CSS3 que recriam linhas de varredura de antigos monitores da Frota Estelar, brilhos neon difusos e vinhetas escurecidas.
- 🖼️ **Galeria de Relatórios com Sistema Lightbox**: Grid modular de fotos, interceptações de radar e arquivos de missão de observação estelar que podem ser ampliados e analisados em detalhes através de modais interativos.
- 🔢 **Contadores de Estatísticas Galácticas em Tempo Real**: Números de tropas, anos-luz percorridos e alertas de ameaça que são contados com animação fluida no momento em que a seção entra na área de visualização do navegador.
- 🛸 **Interface de Terminal com Glassmorphism**: Cards e painéis de dados com desfoque de fundo translucente (`backdrop-filter`), bordas luminosas e tipografia futurista inspirada em clássicos da ficção científica.

---

## 💻 Tecnologias Utilizadas

A aplicação foi integralmente construída sob os pilares das tecnologias nativas da web, sem a utilização de bibliotecas externas, assegurando leveza e performance gráfica máxima:

- **HTML5 Semântico**: Estruturação lógica e bem definida para seções de terminais, relatórios de dados e modais, garantindo perfeita acessibilidade e legibilidade de código.
- **CSS3 Moderno**: Efeitos visuais avançados utilizando CSS Grid Layout, Flexbox, Variáveis CSS para temas neon (Roxo Espacial e Ciano), animações `@keyframes` de pulsos de luz e filtros de sobreposição CRT.
- **JavaScript Vanilla (ES6+)**: Lógica e arquitetura orientada a objetos para o motor de renderização de partículas (*Starfield Canvas Engine*), controle interativo da galeria Lightbox e observadores de rolagem da tela.
- **HTML5 Canvas API**: Desenho e computação trigonométrica das coordenadas, escala e velocidade de centenas de estrelas em tempo real na tela do usuário.

---

## 📁 Estrutura de Arquivos

```text
monstro-estranho/
│
├── imagens/         # Registros visuais, relatórios da Frota Estelar, ícones e assets de galeria
├── index.css        # Estilização sci-fi, efeitos de scanlines CRT, neon glows e glassmorphism
├── index.html       # Estrutura semântica da interface de terminal e relatórios interativos
├── index.js         # Motor Canvas para o campo estelar (Starfield), lightbox e contadores
├── README.md        # Documentação completa da missão e diretrizes de bordo (este arquivo)
├── CONTRIBUTING.md  # Guia para alistamento e contribuição de cadetes na Frota Estelar
└── LICENSE          # Licença MIT de código aberto
```

---

## 🚀 Como Executar o Projeto

Assumir o controle dos terminais de monitoramento galáctico em sua máquina local é um processo rápido e sem complicações:

1. **Opção 1: Direto no Navegador (Acesso Instantâneo à Frota)**
   - Faça o clone deste repositório em seu terminal:
     ```bash
     git clone https://github.com/carlosguedes-dev/monstro-estranho.git
     ```
   - Navegue até a pasta `monstro-estranho/` e dê um **duplo clique** no arquivo `index.html`. A interface espacial será carregada automaticamente em seu navegador favorito (Google Chrome, Firefox, Edge, Safari).

2. **Opção 2: Com VS Code & Live Server (Recomendado)**
   - Abra a pasta do projeto no seu editor [Visual Studio Code](https://code.visualstudio.com/).
   - Instale a extensão **Live Server** (caso ainda não possua).
   - Clique com o botão direito sobre o arquivo `index.html` e selecione **"Open with Live Server"**. O site rodará em um servidor local com auto-reload instantâneo a cada modificação nos códigos da nave.

3. **Opção 3: Deploy Online para Toda a Galáxia via GitHub Pages**
   - Suba o seu repositório atualizado para a sua conta no GitHub.
   - Nas configurações do repositório (**Settings** > **Pages**), selecione a branch `main` no diretório raiz e salve.
   - Em poucos segundos, o seu terminal estará online e pronto para receber relatórios de qualquer ponto do universo!

---

## 🤝 Como Contribuir

A Frota Estelar precisa de novos engenheiros de software! Se você tem ideias para novos relatórios alienígenas, otimizações no motor gráfico de Canvas, efeitos sonoros ou novos filtros de tela sci-fi, consulte o arquivo [CONTRIBUTING.md](CONTRIBUTING.md) e envie o seu *Pull Request*.

---

## 📄 Licença

Este projeto é disponibilizado publicamente sob a licença de código aberto **MIT**. Veja o arquivo [LICENSE](LICENSE) para consultar os termos completos de uso e distribuição.

---

<div align="center">
  <p>Feito com todo o carinho e dedicação por <a href="https://github.com/carlosguedes-dev">Carlos Guedes</a> ❤️</p>
  <p><b>Explorando os confins do código e do universo digital! 🚀🌌✨</b></p>
</div>
