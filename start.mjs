import assert from "node:assert/strict";
const story = "என் முதல் சம்பளத்தில் அம்மாவுக்கு ஒரு நீலப் புடவை வாங்கினேன்.";
function validate({evidence,question}) {
  if(typeof evidence !== "string" || !evidence.trim() || !story.includes(evidence)
    || typeof question !== "string" || !/[\u0B80-\u0BFF]/u.test(question)
    || !/^[^?\n]{3,160}\?$/u.test(question.trim())) throw Error("Review required: invalid evidence or question");
  return {evidence,question};
}
async function generate(key,request=fetch) {
  if(!key) throw Error("Set SARVAM_API_KEY locally or run node start.mjs --test");
  const response=await request("https://api.sarvam.ai/v1/chat/completions",{
    method:"POST",signal:AbortSignal.timeout(30000),
    headers:{"Content-Type":"application/json","api-subscription-key":key},
    body:JSON.stringify({model:"sarvam-105b",response_format:{type:"json_object"},messages:[
      {role:"system",content:'Return a JSON object with evidence (exact Tamil phrase copied from the story) and question (one short, warm open-ended Tamil follow-up for a grandchild to ask Paati on their next call, ending with ?). Ask about a missing detail. Never assume the reaction or invent facts.'},
      {role:"user",content:story}
    ]})
  });
  if(!response.ok) throw Error("Sarvam HTTP "+response.status);
  return validate(JSON.parse((await response.json()).choices[0].message.content));
}
if(process.argv.includes("--test")){
  const sample={evidence:"நீலப் புடவை",question:"பாட்டி, புடவையைப் பார்த்ததும் உங்க அம்மா என்ன சொன்னாங்க?"};
  const mock=async (_,o)=>{
    assert.equal(JSON.parse(o.body).messages[1].content,story);
    return Response.json({choices:[{message:{content:JSON.stringify(sample)}}]});
  };
  assert.deepEqual(await generate("mock",mock),sample);
  assert.throws(()=>validate({...sample,evidence:"1995"}));
  assert.throws(()=>validate({...sample,question:""}));
  await assert.rejects(generate("mock",async()=>new Response(null,{status:429})),/429/);
  console.log("Offline tests passed. Fictional example:",sample);
}else{
  try{console.log(await generate(process.env.SARVAM_API_KEY))}
  catch(e){console.error(e.message);process.exitCode=1}
}
