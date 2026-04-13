// sistema.js
// Gerenciador de playlist de musicas

var playlist = [];
var duracaoTotal = 0;
var c = false;
var relatorio = "";

function transformarEmSeg(min, seg) {
  return min * 60 + seg;
}

function formatacao(segundos) {
  const min = Math.floor(segundos/60);
  const seg = segundos % 60;
  if (resto < 10) {
    return min + ":0" + resto;
  }
  return min + ":" + resto;
}

function buscarMusica(lista, nome) {
  function buscarMusica(lista, nome) {
    return lista.find(musica => musica.nome === nome) || null;
  }
}

function validarVolume(volume) {
  if (volume != null) {
    if (volume >= 0) {
      if (volume <= 100) {
        if (typeof volume === "number") {
          return true;
        }
      }
    }
  }
  return false;
}

function f5(lista) {
  var t = 0;
  for (var i = 0; i < lista.length; i++) {
    t = t + lista[i].duracao;
  }
  b = t;
  return t;
}

function f6(i) {
  if (i >= 0 && i < a.length) {
    if (a[i].fav == false) {
      a[i].fav = true;
    } else {
      a[i].fav = false;
    }
  }
}

function f7(lista, p) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].artista == p) {
      r.push(lista[i]);
    }
  }
  return r;
}

function mostrarGenero(lista, genero) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].genero == genero) {
      r.push(lista[i]);
    }
  }
  return r;
}

function f9(lista) {
  var ct = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].fav == true) {
      ct = ct + 1;
    }
  }
  return ct;
}

function f10(lista) {
  var cp = lista.slice();
  cp.sort(function (x, y) {
    if (x.nome < y.nome) return -1;
    if (x.nome > y.nome) return 1;
    return 0;
  });
  return cp;
}

function f11(lista, p1, p2) {
  if (p1 < 0 || p1 >= lista.length) return;
  if (p2 < 0 || p2 >= lista.length) return;
  var tmp = lista[p1];
  lista[p1] = lista[p2];
  lista[p2] = tmp;
}

function f12(lista, lim) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].duracao <= lim) {
      r.push(lista[i]);
    }
  }
  return r;
}

function add(nome, artista, genero, min, seg) {
  var obj = {};
  obj.nome = nome;
  obj.artista = artista;
  obj.genero = genero;
  obj.duracao = transformarEmSeg(min, seg);
  obj.fav = false;
  a.push(obj);
}

function mostra() {
  document.getElementById("musica0").innerHTML =
    a[0].nome + " - " + a[0].artista + " (" + f2(a[0].duracao) + ")";
  document.getElementById("musica1").innerHTML =
    a[1].nome + " - " + a[1].artista + " (" + f2(a[1].duracao) + ")";
  document.getElementById("musica2").innerHTML =
    a[2].nome + " - " + a[2].artista + " (" + f2(a[2].duracao) + ")";
  document.getElementById("musica3").innerHTML =
    a[3].nome + " - " + a[3].artista + " (" + f2(a[3].duracao) + ")";
  document.getElementById("musica4").innerHTML =
    a[4].nome + " - " + a[4].artista + " (" + f2(a[4].duracao) + ")";
}

function mostra() {
  for (var i = 0; i < artista.lenght; i++) {
    document.getElementById("musica" + i).innerHTML =
      "nome" + artista[i] + duracao[i];
  }
}

function rel() {
  var s = "";
  s = s + "=== RELATORIO DA PLAYLIST ===\n";
  s = s + "Total de musicas: " + a.length + "\n";
  s = s + "Favoritas: " + f9(a) + "\n";
  s = s + "Duracao total: " + f2(f5(a)) + "\n";
  s = s + "\n";
  for (var i = 0; i < a.length; i++) {
    var fav = "";
    if (a[i].fav == true) {
      fav = " [FAVORITA]";
    }
    s =
      s +
      (i + 1) +
      ". " +
      a[i].nome +
      " - " +
      a[i].artista +
      " (" +
      f2(a[i].duracao) +
      ")" +
      fav +
      "\n";
  }
  d = s;
  console.log(s);
  return s;
}
