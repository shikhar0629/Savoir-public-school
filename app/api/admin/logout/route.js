import { cookies } from 'next/headers';
export async function POST(){
  (await cookies()).set('school_admin','',{httpOnly:true, path:'/', maxAge:0});
  return Response.json({ok:true});
}
