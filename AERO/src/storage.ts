import { createClient, SupabaseClient } from '@supabase/supabase-js';
export type AppState = { completed:string[]; flashcardsReviewed:string[]; tasks:Task[]; projects:Project[]; notes:Note[]; sessions:Session[]; targetDate:string; profileName:string; semester:string; theme:'dark' };
export type Task = {id:string;title:string;category:string;date:string;done:boolean};
export type Project = {title:string;area:string;status:string;progress:number;deadline:string;description:string};
export type Note = {id:string;title:string;body:string;category:string;updated:string};
export type Session = {date:string;minutes:number;category:string};
export const STORAGE_KEY='aero-command-state-v1';
export const defaultState:AppState={completed:[],flashcardsReviewed:[],tasks:[{id:'t1',title:'Study AFCAT English for 30 minutes',category:'AFCAT',date:new Date().toISOString().slice(0,10),done:false},{id:'t2',title:'Revise one aerodynamics concept',category:'Engineering',date:new Date().toISOString().slice(0,10),done:false}],projects:[],notes:[],sessions:[],targetDate:'',profileName:'Cadet',semester:'4th Semester',theme:'dark'};
export function loadState():AppState { try { const raw=localStorage.getItem(STORAGE_KEY); if(!raw)return {...defaultState,projects:[]}; return {...defaultState,...JSON.parse(raw)}; } catch { return defaultState; } }
export function saveState(state:AppState){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
let client:SupabaseClient|null=null;
export function getSupabase(){const url=import.meta.env.VITE_SUPABASE_URL as string|undefined;const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;if(!url||!key)return null;if(!client)client=createClient(url,key);return client;}
export async function cloudSignIn(email:string){const supabase=getSupabase();if(!supabase)throw new Error('Supabase is not configured. Add the URL and anon key to .env.local.');const {error}=await supabase.auth.signInWithOtp({email,options:{emailRedirectTo:window.location.origin}});if(error)throw error;}
export async function cloudSignOut(){const supabase=getSupabase();if(!supabase)return;const {error}=await supabase.auth.signOut();if(error)throw error;}
export async function cloudUser(){const supabase=getSupabase();if(!supabase)return null;const {data}=await supabase.auth.getUser();return data.user?.email??null;}
export async function cloudSave(state:AppState){const supabase=getSupabase();if(!supabase)throw new Error('Supabase is not configured. Add the URL and anon key to .env.local.');const {data:{user},error:authError}=await supabase.auth.getUser();if(authError||!user)throw new Error('Sign in to Supabase before syncing.');const {error}=await supabase.from('user_progress').upsert({user_id:user.id,state,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error)throw error;}
export async function cloudLoad():Promise<AppState|null>{const supabase=getSupabase();if(!supabase)throw new Error('Supabase is not configured.');const {data:{user}}=await supabase.auth.getUser();if(!user)throw new Error('Sign in to Supabase before syncing.');const {data,error}=await supabase.from('user_progress').select('state').eq('user_id',user.id).maybeSingle();if(error)throw error;return data?.state?{...defaultState,...data.state}:null;}
