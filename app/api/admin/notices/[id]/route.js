import { authorized, db, sameOrigin } from '../../../../../lib/admin';
export async function DELETE(req, { params }){
  if(!sameOrigin(req)) return Response.json({error:'Bad origin'},{status:403});
  if(!(await authorized())) return Response.json({error:'Unauthorized'},{status:401});
  const { id } = await params;
  await db().query('DELETE FROM school_notices WHERE id=$1', [id]);
  return Response.json({ok:true});
}
