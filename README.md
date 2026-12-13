# Automação de Limpeza e Formatação de Questões no Adobe InDesign

Script desenvolvido em **ExtendScript (JavaScript)** para automatizar a higienização textual e a aplicação de estilos tipográficos em apostilas, simulados e cadernos de questões no **Adobe InDesign**.

## Problema Resolvido
Materiais didáticos recebidos de autores frequentemente contêm inconsistências de digitação (espaços duplicados, tabulações irregulares, quebras de parágrafo vazias) e ausência de hierarquia visual entre enunciados e alternativas, gerando alto retrabalho manual na etapa de diagramação.

## Funcionalidades
- Higienização automática em lote utilizando expressões regulares (**GREP**).
- Remoção de espaços excedentes, tabulações e linhas em branco consecutivas.
- Identificação automática de alternativas (`A)` a `E)`) e aplicação de estilo de parágrafo dedicado.
- Destaque automático da numeração de questões via estilo de caractere.

## Tecnologias Utilizadas
- Adobe InDesign
- ExtendScript (`.jsx`) / JavaScript
- Expressões Regulares (GREP)

## Como Usar
1. Copie `limpar_formatar_questoes.jsx` para a pasta de scripts do InDesign (painel **Scripts** → clique direito em *User* → **Revelar no Finder/Explorer**).
2. No documento, crie os estilos `Alternativa_Padrao` (parágrafo) e `Negrito_Questao` (caractere).
3. Com o documento aberto, dê dois cliques no script no painel **Scripts**.

## Autor
**Diego Rodrigo Silva Viana**
