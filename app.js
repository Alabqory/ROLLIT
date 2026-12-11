const  MyRoll = document.getElementById(`MyRoll`)
const RollH2 = document.getElementById(`RollH2`)
const RollLabel = document.getElementById(`RollLabel`)
const min = 3
const max = 10
let LabelNum

MyRoll.onclick = function(){
   LabelNum = Math.floor(Math.random()* (max -min) + min) 
   RollH2.textContent = LabelNum

   if (LabelNum >=5 && LabelNum <=7){
    RollLabel.textContent = `you are great`
   }
   else if(LabelNum > 7){
    RollLabel.textContent = `Excellent!!!`
   }
   else{
    RollLabel.textContent = `Please try again`
   }
}
