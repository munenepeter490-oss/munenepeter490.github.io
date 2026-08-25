const modal=document.getElementById("modal");
const title=document.getElementById("modal-title");
const price=document.getElementById("modal-price");

document.querySelectorAll(".buy").forEach(btn=>{
  btn.addEventListener("click",()=>{
    title.textContent=btn.dataset.plan;
    price.textContent="Price: "+btn.dataset.price;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden","false");
  });
});

function closeModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
}
document.querySelector(".close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

document.querySelector(".menu").addEventListener("click",()=>{
  const nav=document.querySelector("nav");
  const open=nav.style.display==="flex";
  nav.style.display=open?"none":"flex";
  if(!open){
    nav.style.position="absolute";
    nav.style.top="68px";
    nav.style.left="0";
    nav.style.right="0";
    nav.style.padding="20px";
    nav.style.flexDirection="column";
    nav.style.background="#111218";
  }
});
