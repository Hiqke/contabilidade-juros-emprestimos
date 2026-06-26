# Contabilidade de Juros de Empréstimos 🚀

Um pequeno app HTML/CSS/JS para calcular juros sobre empréstimos — pensado para quem empresta dinheiro e precisa de respostas rápidas. Use para demonstrar propostas ao cliente ou testar cenários (10, 30 dias, etc.).

**O que tem aqui**
- `contabilidade_juros_emprestimos.htm` — interface principal (linka `css/` e `js/`).
- `css/contabilidade_juros_emprestimos.css` — estilos.
- `js/contabilidade_juros_emprestimos.js` — lógica de cálculo.

**Como funciona (resumo)**
- Taxa diária: padrão 1% ao dia (ajustável).
- Fórmula usada: juros totais = principal × taxa_diária × dias.
- Exibe: taxa diária, juros por dia, juros totais e total a pagar.

Uso rápido (abrir no navegador):
1. Abra `contabilidade_juros_emprestimos.htm` no navegador.
2. Insira `valor`, ajuste a `taxa diária` (padrão 1%) e o número de `dias`.
3. Clique em "Calcular e demonstrar lançamento" e copie o resultado.

Comandos Git locais (já inicializei e comitei localmente):
```bash
cd "c:/Users/muniz/Downloads/curriculo"
# (opções para subir ao GitHub abaixo)
```

Como subir para o GitHub (opções):

- Usando `gh` (GitHub CLI), cria e envia tudo automaticamente:
```bash
gh repo create NOME-DO-REPO --public --source=. --remote=origin --push
# após isso, compartilhe: https://github.com/SEU-USER/NOME-DO-REPO
```

- Manual (crie o repositório no GitHub e cole o remote):
```bash
git remote add origin https://github.com/SEU-USER/NOME-DO-REPO.git
git push -u origin main
```

Sugestão de `NOME-DO-REPO`: `contabilidade-juros-emprestimos` 🔖

Se quiser, eu posso:
- Criar o repositório remoto e dar `push` (preciso que você autorize/tenha `gh` configurado). ✅
- Gerar um link direto de demonstração (ex.: GitHub Pages) após o push. 🌐

Qual o próximo passo? Quer que eu crie o repositório remoto para você (usando `gh`) e faça o push automaticamente?