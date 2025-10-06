document.querySelector("#form-validd").addEventListener("submit" , function(event){

    var works=document.querySelector("#works").value;
    var result=document.querySelector("#result");

    if (works==""){
        alert("Enter value");
        event.preventDefault();
     }
    else{

        var myLi= document.createElement("li");
        myLi.innerHTML = works;

        var deleteBtn = document.createElement("button");
        deleteBtn.type = "button"; 
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';  
        deleteBtn.classList.add("btn", "btn-danger", "btn-sm", "ml-2");

        deleteBtn.addEventListener("click", function() {
            myLi.remove();
        });

    
        myLi.appendChild(deleteBtn);
        result.append(myLi);
        document.querySelector("#works").value ='';
        event.preventDefault();    
    }
})