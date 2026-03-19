const obj = {
  wins: 0,
  losses: 0,
  ties: 0,
};
update();
function rps(move) {
  let cp = fun();
  let r = "";
  if (move === "rock") {
    if (cp === "rock") r = "Tie.";
    else if (cp === "paper") r = "You lose.";
    else r = "You won.";
  } else if (move === "paper") {
    if (cp === "rock") r = "You won.";
    else if (cp === "paper") r = "Tie.";
    else r = "You lose.";
  } else {
    if (cp === "rock") r = "You lose.";
    else if (cp === "paper") r = "You won.";
    else r = "Tie.";
  }
  if (r === "You won.") obj.wins++;
  else if (r === "You lose.") obj.losses++;
  else obj.ties++;
  update();
  document.querySelector(".p-2").innerHTML = r;
  document.querySelector(".p-3").innerHTML =
    `You <img class="ic-1" src="${move}-emoji.png"><img class="ic-1" src="${cp}-emoji.png"> Computer`;
  // alert(`You picked ${move}. Computer picked ${cp}. ${r}.\nwins : ${obj.wins}\nlosses : ${obj.losses}\nties : ${obj.ties}`);
}
function update() {
  document.querySelector(".p-1").innerHTML =
    `Wins : ${obj.wins}, Losses : ${obj.losses}, Ties : ${obj.ties}`;
}
function fun() {
  let n = Math.random();

  let m = "";
  if (n >= 0 && n < 1 / 3) m = "rock";
  else if (n >= 1 / 3 && n < 2 / 3) m = "paper";
  else m = "scissor";

  return m;
}
