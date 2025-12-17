let usedOptions = false;
const categories = ["AFA", "MICHU", "PRIMO", "FAMILIA", "BOCA"];
const pointsList = [100, 200, 300];
const resultImg = document.getElementById("resultImg");

let score = 0;
let current = null;   // 👈 importante

const questions = {
  AFA: {
    100: {
      q: "¿Quien es el Admin de AFA?",
      a: "Fito",
      options: ["Alonori", "Longa", "Fito","Primo", "Ivancito", "Guido",]
    },
    200: {
      q: "¿En que año se creó el grupo Volvio Afa?",
      a: "2019",
      options: ["2017", "2018", "2019"]
    },
    300: {
      q: "¿Cual fue la primera publicación del IG de AFA?",
      a: "Cara de Fito con Ivancito",
      options: ["Cara de Fito con Ivancito", "Ivancito re duro", "Guidito y Longaniza en el G18"]
    }
  },
  
  MICHU: {
    100: {
      q: "¿Cual es el numero de telefono de Michu?",
      a: "1159932537",
      options: ["1159932537", "1159233587", "1159332557"]
    },
    200: {
      q: "¿Con que promedio se recibio Michu en UBA?",
      a: "8.24",
      options: ["8.12", "8.24", "8.45"]
    },
    300: {
      q: "¿Quien es el unico pibe que le comentó a Michu su primera foto de IG?",
      a: "Marto Grimberg",
      options: ["Maxi Majlis", "Lean Avruj", "Roman Eskinazi","Marto Grimberg", "Nestor Cataife"]
    }
  },

    PRIMO: {
    100: {
      q: "¿Que dice el pie de foto de la unica publicacion del Primo en IG?",
      a: "Habia sol",
      options: ["Hacia calor", "Nada", "Habia sol"]
    },
    200: {
      q: "¿Cuantos grupos de WPP comparte el Primo con Fito?",
      a: "47",
      options: ["26","38", "47", "52"]
    },
    300: {
      q: "¿Cuantas mujeres con tic azul sigue el Primo en IG?",
      a: "6",
      options: ["6","8", "10", "12"]
    }
  },

    FAMILIA: {
    100: {
      q: "¿Como se llama el canal de Marcelo en YT?",
      a: "paseando con marcelo",
      options: ["Turismo con Marcelo", "Recorriendo con Marcelo", "Paseando con Marcelo", "Conociendo con Marcelo"]
    },
    200: {
      q: "¿Cual es el nombre de Ivancito en hebreo?",
      a: "Uriel",
      options: ["Uriel", "Ivan", "David", "Lior"]
    },
    300: {
      q: "¿Cuando cumplen los melli?",
      a: "2/4",
      options: ["29/3", "1/4", "2/4"]
    }
  },

    BOCA: {
    100: {
      q: "¿A que jugador puteó el primo en un partido y ya no jugaba mas en Boca?",
      a: "Somoza",
      options: ["Mas", "Vergini", "Somoza","Franco Sosa", "Fede Bravo"]
    },
    200: {
    q: "¿En qué año Boca ganó su primera Copa Libertadores?",
    a: "1977",
    options: ["1975", "1977", "1978", "1969"]
    },
    300: {
      q: "¿Contra que rival jugó boca la primera vez que fue AFA BOSTERA a la cancha?",
      a: "Huracan",
      options: ["Newells", "Huracan", "Banfild", "Lanus"]
    }
  }




};


const board = document.getElementById("board");
const modal = document.getElementById("modal");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const scoreEl = document.getElementById("score");

categories.forEach(cat => {
  const header = document.createElement("div");
  header.className = "cat";
  header.innerText = cat;
  board.appendChild(header);
});

// 2) Luego: filas 100 / 200 / 300 (en orden)
pointsList.forEach(points => {
  categories.forEach(cat => {
    const cell = document.createElement("div");
    cell.className = `cell p${points}`;
    cell.innerText = points;
    cell.onclick = () => openQuestion(cell, cat, points);
    board.appendChild(cell);
  });
});

function openQuestion(cell, cat, points){
  if(cell.classList.contains("used")) return;

  current = { cell, cat, points };
  usedOptions = false;

  const q = questions[cat][points];
  questionEl.innerText = q.q;
  answerEl.value = "";

  document.getElementById("optionsBox").classList.add("hidden");
  document.getElementById("btnOptions").disabled = false;

  modal.style.display = "flex";
}
document.getElementById("btnOptions").onclick = () => {
  const box = document.getElementById("optionsBox");
  const q = questions[current.cat][current.points];

  box.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      answerEl.value = opt.toLowerCase();
    };
    box.appendChild(btn);
  });

  box.classList.remove("hidden");
  usedOptions = true;
};

function renderOptions(options){
  const box = document.getElementById("optionsBox");
  box.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      answerEl.value = opt.toLowerCase();
    };
    box.appendChild(btn);
  });
}


function closeModal() {
  modal.style.display = "none";
}

function checkAnswer(){
  const userAnswer = answerEl.value.trim().toLowerCase();
  const correct = questions[current.cat][current.points].a.trim().toLowerCase();

  let earned = 0;

  // Primero calculo puntos
  if(userAnswer === correct){
    earned = current.points;
    if(!usedOptions) earned += 30;

    score += earned;
    scoreEl.innerText = score;

    alert(`Dale AFA Krainera, shoteen un whisky 🥃 (+${earned})`);

    // Foto en el casillero (correcto)
    current.cell.innerHTML = "";
    const img = document.createElement("img");
    img.src = "./images/afa.jpg";
    current.cell.appendChild(img);

  } else {
    alert("Dale primo, shotea un whisky 🥃");

    // Foto en el casillero (incorrecto)
    current.cell.innerHTML = "";
    const img = document.createElement("img");
    img.src = "./images/primo.jpg";
    current.cell.appendChild(img);
  }

  current.cell.classList.add("used");
  closeModal();
}
