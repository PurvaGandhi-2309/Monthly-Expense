let button = document.querySelector(".button");
let name = document.getElementById("name")
let expense = document.getElementById("expense")
let month = document.querySelector("select")
let output = document.querySelector(".output")

button.addEventListener('click', function(){
    let n = name.value;
      let e = expense.value;
        let m = month.value;

        if(n && e && m){
        //     output.textContent += n + " "+  e + " "+ m ;
            
        //    name.value ='';
        //      expense.value ='';
        //        month.selectedIndex = 0;


        // } else {
        //     output.textContent = "Please all fields";
        // }
                output.innerHTML += n + " "+  e + " "+ m + " " + "<br>";
           


        name.value = '';
        expense.value = '';
        month.selectedIndex = 0;

    } else {
        alert("Please fill all fields");
    }
});
