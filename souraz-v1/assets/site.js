document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
 if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 const form=document.querySelector("#rfq-form");
 if(form)form.addEventListener("submit",async e=>{
  e.preventDefault();const status=form.querySelector(".form-status"),button=form.querySelector("button[type=submit]");
  status.classList.add("show");status.textContent="Sending your request…";button.disabled=true;
  try{
   const data=new FormData(form);
   const res=await fetch("/api/rfq",{method:"POST",body:data});
   const result=await res.json();
   if(!res.ok)throw new Error(result.error||"Unable to submit your request.");
   status.textContent="Thank you. Your request has been received. Reference: "+result.reference+". We will review the details and follow up by email.";
   form.reset();
  }catch(err){status.textContent=err.message+" Please try again or contact us by email."; }
  finally{button.disabled=false;}
 });
});