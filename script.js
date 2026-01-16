function login() {
  let id = loginId.value;
  let pw = loginPassword.value;
  if (!id || !pw || pw.length < 4) {
    loginMessage.textContent = "Invalid login details";
    return;
  }
  localStorage.loggedIn = "true";
  localStorage.currentUser = id;
  location.href = "index.html";
}

function checkLogin() {
  if (localStorage.loggedIn !== "true") location.href = "login.html";
}

function logout() {
  localStorage.clear();
  location.href = "login.html";
}

let votes = JSON.parse(localStorage.votes || '{"A":0,"B":0,"C":0}');
let voted = JSON.parse(localStorage.voted || "[]");

function submitVote() {
  let id = studentId.value;
  let choice = document.querySelector("input[name=candidate]:checked");
  if (!choice || voted.includes(id)) return alert("Invalid vote");
  votes[choice.value]++;
  voted.push(id);
  localStorage.votes = JSON.stringify(votes);
  localStorage.voted = JSON.stringify(voted);
  message.textContent = "Vote submitted!";
  loadResults();
}

function loadResults() {
  if (a) a.textContent = votes.A;
  if (b) b.textContent = votes.B;
  if (c) c.textContent = votes.C;
}

function openPopup(id){ document.getElementById(id).style.display="flex";}
function closePopup(id){ document.getElementById(id).style.display="none";}
