import { cookies } from 'next/headers';
import { passwordOK, token, sameOrigin } from '../../../../lib/admin'
export async function POST(req){
  if(!sameOrigin(req)) return Response.json({error:'Bad origin'},{status:403});
  const { password } = await req.json();
  if(!passwordOK(password)) return Response.json({error:'Wrong password'},{status:401});
  (await cookies()).set('school_admin', token(), {httpOnly:true, path:'/', maxAge:8*60*60, sameSite:'lax'});
  return Response.json({ok:true});
}
