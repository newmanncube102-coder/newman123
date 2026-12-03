import { getPayload } from 'payload'
import config from '@payload-config'
const topics=['General enquiry','Volunteering','Partnerships','Education','Visit us']
export async function POST(request:Request){
 try {
  const origin=request.headers.get('origin'); if(origin&&origin!==new URL(request.url).origin&&origin!==process.env.FIGMA_PUBLIC_URL)return Response.json({message:'Request origin not allowed.'},{status:403})
  const raw=await request.text();if(raw.length>10000)return Response.json({message:'Your message is too long.'},{status:413})
  let body;try{body=JSON.parse(raw)}catch{return Response.json({message:'Invalid form submission.'},{status:400})}
  const {kind,consent}=body;const email=typeof body.email==='string'?body.email.trim().toLowerCase():''
  if(body.website||!['newsletter','contact'].includes(kind)||consent!==true||email.length>254||!/^\S+@\S+\.\S+$/.test(email))return Response.json({message:'Please enter a valid email address and provide consent.'},{status:400})
  const payload=await getPayload({config})
  if(kind==='newsletter'){
   await payload.create({collection:'newsletter-requests',overrideAccess:false,context:{publicForm:true},data:{email,consent:true}})
   return Response.json({message:'Thank you. Your newsletter request has been saved for the PDC team. You are not yet subscribed to an automated mailing service.'})
  }
  const name=typeof body.name==='string'?body.name.trim():'';const message=typeof body.message==='string'?body.message.trim():'';const topic=body.topic
  if(!name||name.length>100||message.length<10||message.length>5000||!topics.includes(topic))return Response.json({message:'Please provide your name, a valid topic, and a message between 10 and 5,000 characters.'},{status:400})
  await payload.create({collection:'enquiries',overrideAccess:false,context:{publicForm:true},data:{name,email,topic,message,consent:true}})
  if(process.env.RESEND_API_KEY&&process.env.CONTACT_FROM_EMAIL&&process.env.CONTACT_TO_EMAIL){
   try{const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.CONTACT_FROM_EMAIL,to:process.env.CONTACT_TO_EMAIL,reply_to:email,subject:`PDC enquiry: ${topic}`,text:`${name} <${email}>\n\n${message}`})});if(sent.ok)return Response.json({message:'Thank you. Your enquiry has been saved and emailed to the team.'})}catch{}
  }
  return Response.json({message:'Your enquiry has been saved securely. Email delivery is not yet available; for a direct response, please email info@painteddog.org.'})
 }catch{return Response.json({message:'We could not save your request. Please try again or email info@painteddog.org.'},{status:503})}
}
