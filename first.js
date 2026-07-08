let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#btn");
let msgcontainer=document.querySelector(".msg-container");
let newbtn=document.querySelector("#abtn");
let msgs=document.querySelector("#msg");

let turno=true;


const winningpatterns=[
    [0,1,2],
    [0,4,8],
    [3,4,5],
    [0,4,8],
    [6,7,8],
    [2,5,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
];

const resetgame= () => {
  turn0=true;
  enablebtns();
  msgcontainer.classList.add("hide");
  msgs.innerText="";

};




boxes.forEach( (box) =>{
    box.addEventListener("click", () => {
      if(turno) {
        box.innerText="O";
        turno=false;
      }  else {
        box.innerText="X";
        turno=true;
      }
        box.disabled=true;

        checkwinners();
    });
});

const disablebtns = () => {
  for (let box of boxes) {
    box.disabled=true;
  }
};


const showwinner = (winner) =>{
  msgs.innerText=`congralutaions youre winner ${winner}`;
  msgcontainer.classList.remove("hide");
  disablebtns();
};


const enablebtns = () => {
  for (let box of boxes) {
    box.disabled=false;
    box.innerText="";
  }
};



const checkwinners = () =>{
    for(let patterns of winningpatterns){
    let posval1=boxes[patterns[0]].innerText;
    let posval2=boxes[patterns[1]].innerText;  
    let posval3=boxes[patterns[2]].innerText; 
    
    if(posval1 !="" && posval2 !="" && posval3 !=""){
        if(posval1=== posval2 && posval2===posval3){
          console.log("winner",posval1);
          showwinner(posval1);
        }
    }
     
      }
};


newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);

