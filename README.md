# CO₂ Emissions Calculator – GitHub Copilot Challenge

Calculadora simples e semântica para estimar emissões de CO₂ por viagem entre cidades brasileiras. Projeto desenvolvido como parte do desafio "GitHub Copilot do Pablo" e demonstrando integração de HTML5 semântico, CSS com variáveis (BEM) e lógica JavaScript modular.

## Visão Geral

- Nome do projeto: CO₂ Emissions Calculator – GitHub Copilot Challenge
- Idioma: Português (pt-BR)
- Objetivo: Permitir que o usuário estime a emissão de CO₂ (g e kg) para viagens terrestres entre cidades brasileiras com base na distância e no modo de transporte.

## Tecnologias

- HTML5 semântico
- CSS3 (Custom properties / variáveis CSS, estilo inspirado em Bootstrap, nomenclatura BEM)
- JavaScript (módulos simples em arquivos separados)
- (Opcional) Servidor local: `npx http-server` ou qualquer servidor estático

## Estrutura do projeto

- index.html — Estrutura semântica da aplicação (header, main, footer, formulário)
- css/style.css — Variáveis de tema, sistema de espaçamento, estilos em BEM e regras responsivas
- js/
  - app.js — Lógica principal, inicialização e manipulação do formulário
  - calculator.js — Funções de cálculo de emissões (calculateEmissions, formatEmissions, getEmissionComparison)
  - config.js — Fatores de emissão e constantes de configuração (Config)
  - routes-data.js — Base de dados global `RoutesDB` com rotas populares brasileiras e função `findDistance()`
  - ui.js — Funções para popular datalist, binds de entrada, e renderização de resultados

## Principais funcionalidades (funções)

- RoutesDB (variável global)
  - `RoutesDB.routes` — Array de objetos `{ origin, destination, distanceKM }` com ~40 rotas brasileiras.
  - O arquivo contém comentários explicativos sobre a estrutura.

- findDistance(origin, destination)
  - Normaliza entradas (trim + lowercase).
  - Procura rota em ambas direções (origin→destination e destination→origin).
  - Retorna `distanceKM` se encontrada ou `null` caso contrário.

- calculateEmissions(distance, transportMode)
  - Valida entrada de distância e modo de transporte.
  - Usa fatores definidos em `Config.transport[modo].emissionFactor` (g CO₂/km por passageiro).
  - Retorna objeto com: emissionsGrams, emissionsKg, treesNeeded, creditCost, transportLabel, color, etc.

- formatEmissions(emissionsKg)
  - Formata valores em g/kg para exibição amigável.

- getEmissionComparison(emissionsKg)
  - Retorna texto descritivo (muito baixo / baixo / moderado / alto) com recomendações.

- UI: populateDestinationList(), setupDestinationBindings(), displayResults(), displayCarbonCredits()
  - Gera a lista de cidades para autocomplete (`<datalist id="destinations">`)
  - Auto-preenche distância com base em `findDistance()` quando o modo manual não estiver ativo
  - Renderiza resultados e seção de créditos de carbono (ocultas por padrão com `.hidden`)

## Variáveis de configuração (em `config.js`)

- `Config.transport` — objetos para `bicycle`, `car`, `bus`, `truck` com `emissionFactor` (g/km) e `label`.
- `Config.units` — conversões (g → kg, kg → t)
- `Config.carbonCredit` — parâmetros para estimativa de árvores e custo de compensação
- Mensagens e validações (min/max distance)

## Como usar (desenvolvimento / teste local)

1. Abra um terminal no diretório do projeto:

   cd c:\Users\GGbr\Documents\Projetos-GB\carbon-calculator

2. Inicie um servidor estático (recomendado):

   - Com Node.js instalado (recomendado):
     npx http-server -p 8000 -c-1

   - Ou com Python (se disponível):
     python -m http.server 8000

3. Abra no navegador: http://localhost:8000

4. Preencha o formulário:
   - Escolha `Origem` e `Destino` (autocomplete baseado em `RoutesDB`).
   - A distância será auto-preenchida (se houver rota) ou marque "Inserir distância manualmente" para digitar.
   - Selecione modo de transporte (Bicicleta, Carro, Ônibus, Caminhão).
   - Clique em "Calcular Emissão" para ver resultados e estimativa de créditos de carbono.

## Exemplo rápido (console)

- Testar `findDistance()` via console do browser devtools:

```js
// Depois de carregar os scripts na página
findDistance("São Paulo, SP", "Rio de Janeiro, RJ"); // → 430
findDistance("rio de janeiro, rj", "são paulo, sp"); // → 430 (case-insensitive)
```

- Testar cálculo diretamente:

```js
const result = calculateEmissions(430, 'car');
console.log(result);
```

## Estilo e Acessibilidade

- HTML semântico (header, main, section, footer)
- Formulário com labels associados e legend/fieldset para grupo de transporte
- Uso de `datalist` para ajudar a entrada de cidades
- Elementos interativos com estados de foco visíveis (a11y)

## Como estender

- Atualizar/expandir `RoutesDB.routes` em `routes-data.js` para mais rotas
- Ajustar fatores de emissão em `config.js` conforme fontes locais ou científicas
- Adicionar persistência (localStorage) para salvar últimas consultas
- Integrar API de mapas para calcular rotas reais/auto-fill de distância

## Créditos

Desenvolvido com ❤️ para DIO | Projeto GitHub Copilot do Pablo

---

## Publicação no GitHub Pages

Existem duas maneiras principais de publicar este projeto no GitHub Pages: via GitHub Actions (automático) ou usando o pacote `gh-pages` localmente.

1) Publicação automática com GitHub Actions (recomendado)

- O repositório já inclui um workflow em `.github/workflows/gh-pages.yml` que publica o conteúdo do repositório na branch `gh-pages` sempre que houver um push para `main` ou `master`.
- Para usar: crie um repositório remoto no GitHub, adicione este projeto como remote e faça push para `main`.

Comandos típicos (substitua `<URL-DO-REPO>`):

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <URL-DO-REPO>
git branch -M main
git push -u origin main
```

O GitHub Actions irá rodar automaticamente e publicar a pasta raiz como site. Após a execução bem sucedida, abra `https://<SEU_USUARIO>.github.io/<NOME_DO_REPO>`.

2) Publicação manual com `gh-pages` (alternativa)

- O projeto inclui um `package.json` com um script `deploy` que usa `gh-pages`.
- Passos:

```bash
npm install
npm run deploy
```

Isso publicará os arquivos estáticos na branch `gh-pages` do repositório remoto.

Observações e permissões
- Se preferir usar um domínio customizado, adicione um arquivo `CNAME` com seu domínio e configure o DNS.
- O workflow usa `GITHUB_TOKEN` automático do Actions para publicar; verifique as permissões do repositório se o deploy não ocorrer.


