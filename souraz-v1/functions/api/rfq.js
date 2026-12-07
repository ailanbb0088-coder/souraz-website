const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg","image/png","image/webp","application/pdf"]);
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}})}
function clean(v,n=5000){return String(v||"").trim().slice(0,n)}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
export async function onRequestPost({request,env}){
 try{
  if(!env.DB) return json({error:"The enquiry service is not configured yet. Please contact the website owner."},503);
  const form=await request.formData();
  const name=clean(form.get("name"),120),email=clean(form.get("email"),254),country=clean(form.get("country"),80);
  const category=clean(form.get("category"),100),product=clean(form.get("product"),500);
  if(!name||!validEmail(email)||!country||!category||!product||form.get("consent")!=="yes")return json({error:"Please complete all required fields and provide a valid email address."},400);
  const files=form.getAll("files").filter(f=>f&&typeof f.size==="number"&&f.size>0);
  if(files.length>3)return json({error:"Please upload no more than 3 files."},400);
  for(const f of files){if(f.size>MAX_FILE||!ALLOWED.has(f.type))return json({error:"Each file must be JPG, PNG, WEBP or PDF and no larger than 5 MB."},400);}
  const reference="SQ-"+new Date().toISOString().slice(0,7).replace("-","")+"-"+crypto.randomUUID().slice(0,8).toUpperCase();
  const attachments=[];
  if(files.length){
   if(!env.FILES)return json({error:"File uploads are not configured yet. Please submit without attachments or contact us."},503);
   for(const f of files){
    const key=`rfq/${reference}/${crypto.randomUUID()}-${f.name.replace(/[^a-zA-Z0-9._-]/g,"_").slice(0,100)}`;
    await env.FILES.put(key,f.stream(),{httpMetadata:{contentType:f.type}});
    attachments.push(key);
   }
  }
  const values=[reference,name,email,clean(form.get("company"),160),country,category,product,clean(form.get("product_url"),1000),clean(form.get("quantity"),100),clean(form.get("budget"),120),clean(form.get("timeline"),100),clean(form.get("details"),5000),JSON.stringify(attachments),new Date().toISOString()];
  await env.DB.prepare(`INSERT INTO rfqs (reference,name,email,company,country,category,product,product_url,quantity,budget,timeline,details,attachments,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(...values).run();
  if(env.RESEND_API_KEY&&env.NOTIFY_EMAIL){
   const body=`New SOURAZ enquiry ${reference}\n\nName: ${name}\nEmail: ${email}\nCompany: ${values[3]}\nCountry: ${country}\nCategory: ${category}\nProduct: ${product}\nQuantity: ${values[8]}\nBudget: ${values[9]}\nTimeline: ${values[10]}\nProduct link: ${values[7]}\nDetails: ${values[11]}\nAttachments: ${attachments.join(", ")}`;
   await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:env.FROM_EMAIL||"SOURAZ Website <onboarding@resend.dev>",to:[env.NOTIFY_EMAIL],subject:`New sourcing enquiry ${reference}`,text:body})});
  }
  return json({ok:true,reference});
 }catch(e){return json({error:"We could not process your request. Please try again later."},500);}
}
