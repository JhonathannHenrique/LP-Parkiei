# Parkiei — Landing Page

Landing page do **Parkiei**, sistema de localização de vagas de estacionamento livres desenvolvido como Trabalho de Conclusão de Curso (TCS) de Análise e Desenvolvimento de Sistemas.

**No ar:** https://parkiei.vercel.app

Visão geral do projeto e demais repositórios: [JhonathannHenrique/Parkiei](https://github.com/JhonathannHenrique/Parkiei)

## O que a página apresenta

| Seção | Conteúdo |
| --- | --- |
| **Início** | Proposta do Parkiei e um mapa ilustrativo feito em SVG, com rota, trecho de trânsito e marcadores de vagas livres e ocupadas animados |
| **Funcionalidades** | Busca por raio (vagas da mais próxima à mais distante), busca por destino e o argumento de redução de trânsito |
| **Tecnologia** | Modelo 3D interativo da placa ESP32-CAM (gira sozinho e pode ser girado com o mouse ou o dedo) e o argumento de hardware de baixo custo |
| **Chamada final** | Botões "Acessar Web App" e "Falar com Consultor" |
| **Rodapé** | Link do Instagram do projeto e selo do Google Play |

## Funcionalidades da página

- **Menu fixo** que muda de estilo ao rolar a página.
- **Menu mobile** com botão que alterna entre os ícones de lista e de fechar.
- **Animação de entrada** dos blocos ao rolar, com `IntersectionObserver`.
- **Modelo 3D** em `.glb` exibido com o componente [`<model-viewer>`](https://modelviewer.dev/) do Google.
- **Formulário de contato** em janela modal (nome, telefone, e-mail e assunto), enviado por AJAX ao serviço [FormSubmit](https://formsubmit.co/), com mensagem de sucesso ou erro e botão desabilitado durante o envio.
- **Layout responsivo** com pontos de quebra em 1024 px e 768 px.

Os botões "Baixar App", "Acessar Web App" e o selo do Google Play ainda apontam para `#`: o app e o web app não estão publicados.

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem framework e sem etapa de build)
- [Google Model Viewer](https://modelviewer.dev/) 3.4.0 para o modelo 3D
- [Phosphor Icons](https://phosphoricons.com/) para os ícones
- Fonte Inter (Google Fonts)
- Hospedagem na [Vercel](https://vercel.com/)

## Estrutura

```
LP-Parkiei/
├── index.html        # Estrutura e conteúdo da página
├── styles.css        # Estilos, variáveis de cor, animações e responsividade
├── main.js           # Menu, animações de rolagem, modal e envio do formulário
├── modelagem3D.glb   # Modelo 3D da placa ESP32-CAM
├── logo.jpeg         # Logo do Parkiei
└── Favicon.png       # Ícone da aba
```

## Como rodar localmente

Como é um site estático, basta servir a pasta. O modelo 3D é carregado por requisição, então abra por um servidor local em vez de abrir o `index.html` direto do disco:

```bash
git clone https://github.com/JhonathannHenrique/LP-Parkiei.git
cd LP-Parkiei
python3 -m http.server 8000
```

Depois acesse http://localhost:8000.

## Créditos do modelo 3D

O arquivo `modelagem3D.glb` é o modelo **"Camera shield ESP32-CAM | Wemos D1 Mini"**, de [Stichting Consortium Beroepsonderwijs](https://sketchfab.com/scb3d), publicado no [Sketchfab](https://sketchfab.com/3d-models/camera-shield-esp32-cam-wemos-d1-mini-96f87f90fd83441d94b2e6f646e06661) sob a licença [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/) (informação contida nos metadados do próprio arquivo).

---

**Autor:** Jhonathan Henrique · [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br) · [LinkedIn](https://www.linkedin.com/in/jhonathannhenrique/)
