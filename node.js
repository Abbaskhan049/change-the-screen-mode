let btn=document.querySelector(".btn");
let body=document.querySelector("body");
let cmd=document.querySelector(".cmd");
let currMode="light";


btn.addEventListener("click",()=>{
   if(currMode==="light"){
    currMode="dark";
    body.style.backgroundColor="black";
    cmd.style.color="white";
    btn.style.color="black";
    btn.style.backgroundColor="white";
   }
   else{
    currMode="light";
    body.style.backgroundColor="white";
    cmd.style.color="black";
    btn.style.color="white";
    btn.style.backgroundColor="black";

   }
});
