function goAuction(){
window.location.href="auction.html";
}

function goHome(){
window.location.href="index.html";
}

/* UNDER CONSTRUCTION POPUP */

function goPreviously(){

alert(
"🚧 UNDER CONSTRUCTION 🚧\n\nStay Tuned For Upcoming PSL Match History & Stadium Records."
);
}

function goAbout(){

alert(
"🚧 UNDER CONSTRUCTION 🚧\n\nStay Tuned For More Information About PALAR SUPER LEAGUE."
);
}

/* SIDEBAR */

function toggleMenu(){

const sidebar=
document.getElementById("sidebar");

sidebar.classList.toggle("active");
}

/* CLOSE SIDEBAR WHEN CLICKING OUTSIDE */

document.addEventListener(
"click",
function(event){

const sidebar=
document.getElementById("sidebar");

const hamburger=
document.querySelector(".hamburger");

if(!sidebar || !hamburger){
return;
}

const clickedInsideSidebar=
sidebar.contains(event.target);

const clickedHamburger=
hamburger.contains(event.target);

if(
!clickedInsideSidebar &&
!clickedHamburger
){
sidebar.classList.remove("active");
}
});

/* AUCTION VARIABLES */

let players=[];

let currentPlayerIndex=0;

let currentBid=1;

let highestBidder=null;

let budget=0;

let maxPlayersPerTeam=0;

let timer;

let timeLeft=15;

let bidderNames={
1:"Owner",
2:"Owner"
};

let money={
1:0,
2:0
};

let teams={
1:[],
2:[]
};

/* INPUTS */

const bidder1Input=
document.getElementById("bidder1Input");

const bidder2Input=
document.getElementById("bidder2Input");

const playerInput=
document.getElementById("playerInput");

/* ENTER KEY SHORTCUTS */

if(bidder1Input){

bidder1Input.addEventListener(
"keypress",
function(e){

if(e.key === "Enter"){
bidder2Input.focus();
}
});

bidder2Input.addEventListener(
"keypress",
function(e){

if(e.key === "Enter"){
playerInput.focus();
}
});

playerInput.addEventListener(
"keypress",
function(e){

if(e.key === "Enter"){
addPlayer();
}
});
}

/* ADD PLAYER */

function addPlayer(){

const name=
playerInput.value.trim();

if(name === "") return;

players.push(name);

const li=
document.createElement("li");

li.innerText=name;

document
.getElementById("playerList")
.appendChild(li);

playerInput.value="";

calculateBudget();
}

/* CALCULATE PURSE */

function calculateBudget(){

const totalPlayers=
players.length;

maxPlayersPerTeam=
Math.floor(totalPlayers / 2);

budget=
maxPlayersPerTeam * 8;

money[1]=budget;
money[2]=budget;

document
.getElementById("auctionInfo")
.innerHTML=`

<b>Total Players:</b>
${totalPlayers}<br>

<b>Players Per Team:</b>
${maxPlayersPerTeam}<br>

<b>Purse Per Team:</b>
₹ ${budget} Cr
`;
}

/* START AUCTION */

function startAuction(){

if(players.length < 2){

alert("Add players first");

return;
}

bidderNames[1]=
bidder1Input.value.trim()
|| "Owner";

bidderNames[2]=
bidder2Input.value.trim()
|| "Owner";

document
.getElementById("bidder1Name")
.innerText=
bidderNames[1];

document
.getElementById("bidder2Name")
.innerText=
bidderNames[2];

document
.getElementById("money1")
.innerText=
budget;

document
.getElementById("money2")
.innerText=
budget;

document
.getElementById("auctionSection")
.classList.remove("hidden");

loadPlayer();
}

/* TIMER */

function startTimer(){

clearInterval(timer);

timeLeft=15;

document
.getElementById("timer")
.innerText=timeLeft;

timer=setInterval(()=>{

timeLeft--;

document
.getElementById("timer")
.innerText=timeLeft;

if(timeLeft <= 0){
clearInterval(timer);
}

},1000);
}

/* LOAD PLAYER */

function loadPlayer(){

if(
currentPlayerIndex
>= players.length
){

document
.getElementById("currentPlayer")
.innerText=
"AUCTION FINISHED";

document
.getElementById("currentBid")
.innerText="-";

return;
}

currentBid=1;

highestBidder=null;

document
.getElementById("winnerText")
.innerText="";

document
.getElementById("soldBanner")
.classList.add("hidden");

document
.getElementById("currentPlayer")
.innerText=
players[currentPlayerIndex];

document
.getElementById("currentBid")
.innerText=
currentBid;

startTimer();
}

/* PLACE BID */

function placeBid(bidder){

if(
teams[bidder].length
>= maxPlayersPerTeam
){

alert(
bidderNames[bidder]
+ " squad full"
);

return;
}

if(
money[bidder]
< currentBid + 1
){

alert("Not enough purse");

return;
}

currentBid++;

highestBidder=bidder;

document
.getElementById("currentBid")
.innerText=
currentBid;

document
.getElementById("turnText")
.innerText=
"Highest Bidder: "
+ bidderNames[bidder];

confetti({

particleCount:40,

spread:70,

origin:{y:0.7}
});
}

/* SOLD PLAYER */

function soldPlayer(){

if(highestBidder === null){

alert("No bids placed");

return;
}

clearInterval(timer);

const currentPlayer=
players[currentPlayerIndex];

teams[highestBidder]
.push(currentPlayer);

money[highestBidder]
-= currentBid;

document
.getElementById("money1")
.innerText=
money[1];

document
.getElementById("money2")
.innerText=
money[2];

document
.getElementById("count1")
.innerText=
teams[1].length;

document
.getElementById("count2")
.innerText=
teams[2].length;

const li=
document.createElement("li");

li.innerText=
currentPlayer
+ " - ₹ "
+ currentBid
+ " Cr";

document
.getElementById(
"team" + highestBidder
)
.appendChild(li);

document
.getElementById("winnerText")
.innerText=
currentPlayer
+ " SOLD TO "
+ bidderNames[highestBidder]
+ " FOR ₹ "
+ currentBid
+ " CR";

document
.getElementById("soldBanner")
.classList.remove("hidden");

confetti({

particleCount:300,

spread:180,

origin:{y:0.6}
});

currentPlayerIndex++;

setTimeout(()=>{

loadPlayer();

},2500);
}