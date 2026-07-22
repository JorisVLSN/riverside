"use client";
import { useState } from "react";
import { Hotel } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export default function AuthPage(){const[email,setEmail]=useState("");const[message,setMessage]=useState("");async function signIn(){const client=createClient();if(!client){setMessage("Demo mode is active. Add Supabase keys to enable sign-in.");return;}const{error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:`${location.origin}/auth/callback`}});setMessage(error?.message??"Check your email for the sign-in link.");}return <div className="grid min-h-screen place-items-center bg-slate-900 p-5"><div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-500 text-white"><Hotel/></span><h1 className="mt-6 font-serif text-3xl font-black">Clock in to Riverside.</h1><p className="mt-2 text-sm leading-relaxed text-slate-500">Continue your hotel journey on any device.</p><label className="mt-7 block text-xs font-black uppercase tracking-wider text-slate-500">Work or school email</label><input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-orange-500"/><Button onClick={signIn} className="mt-4 w-full">Send magic link</Button>{message&&<p className="mt-4 rounded-xl bg-slate-100 p-3 text-sm text-slate-600">{message}</p>}</div></div>}

