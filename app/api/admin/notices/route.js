import { authorized, listNotices, init, db, sameOrigin } from '../../../../lib/admin';
export async function GET(){
  if(!(await authorized())) return Response.json({error:'Unauthorized'},{status:401});
  return Response.json({notices: await listNotices()});
}
export async function POST(req){
  if(!sameOrigin(req)) return Response.json({error:'Bad origin'},{status:403});
  if(!(await authorized())) return Response.json({error:'Unauthorized'},{status:401});
  const { title, body, date } = await req.json();
  await init();
  await db().query('INSERT INTO school_notices (title, body, date) VALUES ($1,$2,$3)', [title, body, date]);
  return Response.json({ok:true});
}
