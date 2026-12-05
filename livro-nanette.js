/* =========================================================
   Aniversário do livro "Eu Sobrevivi ao Holocausto" (Dona Nanette)
   - Calcula sozinho quantos anos o livro completa.
   - No dia do aniversário (horário de São Paulo), mostra os avisos.
   Para mudar a data, altere só as três linhas abaixo.
   ========================================================= */
(function () {
  var LIVRO_ANO = 2015; // ano de lançamento
  var LIVRO_MES = 12;   // mês do aniversário (1 a 12)
  var LIVRO_DIA = 5;    // dia do aniversário

  // Data de hoje no fuso de São Paulo, seja qual for o fuso do visitante
  function hojeSP() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
      var o = {};
      p.forEach(function (x) { o[x.type] = parseInt(x.value, 10); });
      return { a: o.year, m: o.month, d: o.day };
    } catch (e) {
      var n = new Date();
      return { a: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
    }
  }

  var h = hojeSP();
  var jaFezEsteAno = (h.m > LIVRO_MES) || (h.m === LIVRO_MES && h.d >= LIVRO_DIA);
  var anos = h.a - LIVRO_ANO - (jaFezEsteAno ? 0 : 1);
  var ehHoje = (h.m === LIVRO_MES && h.d === LIVRO_DIA);
  var proximo = h.a + (jaFezEsteAno ? 1 : 0);
  var anosProximo = proximo - LIVRO_ANO;
  var meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var dataTxt = LIVRO_DIA + ' de ' + meses[LIVRO_MES - 1];

  function plural(n) { return n + (n === 1 ? ' ano' : ' anos'); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  each('[data-livro="anos"]', function (el) { el.textContent = plural(anos); });
  each('[data-livro="anos-num"]', function (el) { el.textContent = anos; });
  each('[data-livro="data"]', function (el) { el.textContent = dataTxt; });
  each('[data-livro="proximo"]', function (el) {
    el.textContent = ehHoje ? 'É hoje!' : 'Em ' + dataTxt + ' de ' + proximo + ', o livro completa ' + plural(anosProximo) + '.';
  });

  if (ehHoje) {
    document.documentElement.classList.add('livro-aniversario');
    each('[data-livro="hoje"]', function (el) { el.hidden = false; });
  }
})();
