import {authorized,configured} from '../../lib/admin';
import AdminPanel from '../../components/AdminPanel';
export const dynamic='force-dynamic';
export const metadata={title:'Management portal | Savoir Public School',robots:{index:false,follow:false}};
export default async function Page(){return <AdminPanel initial={await authorized()} configured={configured()}/>;}
