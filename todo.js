document.getElementById("myform").addEventListener("submit" , function(e){
   e.preventDefault();
   
    let  value = document.getElementById("taskinput").value;
    if (value !== ""){
    let div = document.createElement("div")
   div.classList.add("task")
   let p = document.createElement("p");
   p.id = "text"
   p.innerHTML= value;
   div.appendChild(p);
   
 
  let del = document.createElement("button");
  del.classList.add("deletetask")
  del.innerText="Delete task";
  div.appendChild(del);
   del.addEventListener("click" , function(){
    div.remove();
   })
   let done = document.createElement("button");
  done.classList.add("donetask")
  done.innerText="task completed";
  div.appendChild(done);
  done.addEventListener("click" , function(){
    p.style.textDecoration = "line-through";
    p.style.opacity = 0.7;
  })
   let displayinput = document.getElementById("displayinput");
  displayinput.appendChild(div);

  document.getElementById("taskinput").value = "";
} else {
    alert("enter a task");
}
});
