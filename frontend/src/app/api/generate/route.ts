export const runtime = "nodejs";
export async function POST(request: Request) {
  let data;
  try { data = await request.json(); } catch { return Response.json({error:"Invalid JSON."},{status:400}); }
  if (!data || typeof data.url !== "string" || typeof data.transcript !== "string" || data.url.length > 4096 || data.transcript.length > 500000) return Response.json({error:"Invalid source input."},{status:400});
  try {
    const base = process.env.CHATNOTES_API_URL || "http://127.0.0.1:5000";
    const response = await fetch(base.replace(/\/$/,"") + "/generate", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:data.url,transcript:data.transcript}),signal:AbortSignal.timeout(900000),cache:"no-store"});
    return Response.json(await response.json(),{status:response.status});
  } catch { return Response.json({error:"Cannot reach Flask or generation timed out. Check the backend terminal."},{status:502}); }
}
