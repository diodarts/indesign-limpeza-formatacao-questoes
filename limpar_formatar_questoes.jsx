/**
 * Script: Limpeza e Formatação Automatizada de Cadernos de Questões
 * Autor: Diego Rodrigo Silva Viana
 * Ambiente: Adobe InDesign (ExtendScript / JSX)
 * Descrição: Remove espaços duplicados, quebras de linha vazias e aplica
 *            estilos padronizados aos enunciados e alternativas via GREP.
 */

#target "indesign"

(function () {
    if (app.documents.length === 0) {
        alert("Abra um documento do InDesign antes de executar o script.");
        return;
    }

    var doc = app.activeDocument;

    // 1. Limpeza geral via GREP (espaços duplos, tabs e linhas em branco)
    var regrasLimpeza = [
        { find: "[ \\t]{2,}", change: " " },           // Remove espaços/tabs duplicados
        { find: "^[ \\t]+|[ \\t]+$", change: "" },     // Remove espaços no início/fim de linha
        { find: "\\r{2,}", change: "\\r" }             // Remove parágrafos vazios consecutivos
    ];

    app.findGrepPreferences = NothingEnum.nothing;
    app.changeGrepPreferences = NothingEnum.nothing;

    for (var i = 0; i < regrasLimpeza.length; i++) {
        app.findGrepPreferences.findWhat = regrasLimpeza[i].find;
        app.changeGrepPreferences.changeTo = regrasLimpeza[i].change;
        doc.changeGrep();
    }

    // 2. Identificação e estilização de alternativas (A) a (E) ou a) a e)
    var estiloAlternativa = doc.paragraphStyles.itemByName("Alternativa_Padrao");
    if (estiloAlternativa.isValid) {
        app.findGrepPreferences = NothingEnum.nothing;
        app.changeGrepPreferences = NothingEnum.nothing;
        app.findGrepPreferences.findWhat = "^\\(?[A-Ea-e][\\)\\.]\\s+.*";
        app.changeGrepPreferences.appliedParagraphStyle = estiloAlternativa;
        doc.changeGrep();
    }

    // 3. Destaque em negrito para cabeçalhos de questões (Ex: "Questão 01" ou "01.")
    var estiloNegrito = doc.characterStyles.itemByName("Negrito_Questao");
    if (estiloNegrito.isValid) {
        app.findGrepPreferences = NothingEnum.nothing;
        app.changeGrepPreferences = NothingEnum.nothing;
        app.findGrepPreferences.findWhat = "^(Quest[ãa]o\\s+\\d+|\\d{1,3}[\\.\\)])";
        app.changeGrepPreferences.appliedCharacterStyle = estiloNegrito;
        doc.changeGrep();
    }

    app.findGrepPreferences = NothingEnum.nothing;
    app.changeGrepPreferences = NothingEnum.nothing;

    alert("Limpeza e padronização de questões concluídas com sucesso!");
})();
