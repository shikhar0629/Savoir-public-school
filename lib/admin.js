import {createHmac,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
import pg from 'pg';
const {Pool}=pg;
let pool;
export function db(){if(!process.env.DATABASE_URL) throw Error('Database not configured');return pool??=new Pool({connectionString:process.env.DATABASE_URL});}
export async function init(){await db().query('CREATE TABLE IF NOT EXISTS school_notices (id SERIAL PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, date DATE NOT NULL)');}
export function configured(){return !!(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET && process.env.SESSION_SECRET.length>=32 && process.env.DATABASE_URL);}
function equal(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function passwordOK(p){return configured()&&typeof p==='string'&&equal(p,process.env.ADMIN_PASSWORD);}
function sign(v){return createHmac('sha256',process.env.SESSION_SECRET).update(v).digest('hex');}
export function token(){const exp=String(Date.now()+8*60*60*1000);return exp+'.'+sign(exp);}
export async function authorized(){if(!configured())return false;const v=(await cookies()).get('school_admin')?.value||'';const [exp,sig,...rest]=v.split('.');return !rest.length&&!!sig&&/^\d+$/.test(exp)&&Number(exp)>Date.now()&&equal(sig,sign(exp));}
export function sameOrigin(req){const origin=req.headers.get('origin');return !!origin&&origin===new URL(req.url).origin;}
export async function listNotices(){await init();return (await db().query('SELECT id,title,body,to_char(date,\'YYYY-MM-DD\') AS date FROM school_notices ORDER BY date DESC,id DESC')).rows;}
