arr = Array(9).fill(null);
let currentPlayer = "X"
AllCol = document.querySelectorAll(".col")
isWinner = false;
function checkWinner(){
    if(
        (arr[0] !=null && arr[0] == arr[1] && arr[1]==arr[2]) ||
        (arr[3] !=null && arr[3] == arr[4] && arr[4]==arr[5]) ||
       (arr[6] !=null && arr[6] == arr[7] && arr[7]==arr[8]) ||
       (arr[0] !=null && arr[0] == arr[3] && arr[3]==arr[6]) ||
        (arr[1] !=null && arr[1] == arr[4] && arr[4]==arr[7]) ||
        (arr[2] !=null && arr[2] == arr[5] && arr[5]==arr[8]) ||
        (arr[0] !=null && arr[0] == arr[4] && arr[4]==arr[8]) ||
        (arr[2] !=null && arr[2] == arr[4] && arr[4]==arr[6]) 
    ){
        isWinner = true;
        setTimeout(() => {
              alert(`winner is ${currentPlayer}`);
                reset();
        return;
        }, 0);
    }
    else{
        isWinner = false;
    }
    checkNull = arr.some(val => val===null)
    if(!checkNull && !isWinner){
        setTimeout(() => {
             alert("Draw");
        reset();
        return;
        }, 0);
    }
}

function handleClick(el){
    if(!arr[el.id]){
        arr[el.id] = currentPlayer
        el.innerText = currentPlayer
         checkWinner()
         setTimeout(() => {
            currentPlayer = currentPlayer === "X"? "0":"X"
         }, 0);
    }
}

function reset(){
    console.log("Resetting...")
    arr = arr.map(val=>null)
    AllCol.forEach(element => {
        element.innerText = "";
    });
    currentPlayer = "0";
}
