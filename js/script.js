    //FUNÇÃO QUE EXECUTA TODAS OPERAÇÕES
    function calcular(tipo, valor) {
      console.log(tipo, valor);

      //VERIFICANDO SE O PARÂMETRO RECEBIDO É AÇÃO OU VALOR
      if (tipo === 'acao') {
       
        //LIMPANDO VISOR
        if (valor === 'c') {
          document.getElementById('resultado').value = '';
        }

        //PEGANDO UMA AÇÃO NO VISOR
        if (valor === '+' || valor === '-' || valor === '*' || valor === '/' || valor === '.') {
          document.getElementById('resultado').value += valor;
        }

        //PEGANDO O RESULTADO DAS OPERAÇÕES COM FUNÇÃO EVAL
        if (valor === '=') {
          var valor_campo = eval(document.getElementById('resultado').value);
          document.getElementById('resultado').value = valor_campo;
        }
    
      } else if(tipo === 'valor'){
        document.getElementById('resultado').value += valor;
      }
    }