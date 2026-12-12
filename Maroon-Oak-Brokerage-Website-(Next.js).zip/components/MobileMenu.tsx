"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems, siteConfig } from "@/lib/data";
export default function MobileMenu() {
 const [open,setOpen]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const pathname=usePathname();
 useEffect(()=>{const el=dialog.current;if(!el)return;if(open&&!el.open)el.showModal();if(!open&&el.open)el.close();},[open]);
 useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=previous;};},[open]);
 return <div className="lg:hidden">
 <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(true)} className="flex min-h-12 min-w-12 items-center justify-center text-2xl text-maroon">☰</button>
 <dialog ref={dialog} id="mobile-navigation" aria-label="Site navigation" onClose={()=>setOpen(false)} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-[#111820] p-5 text-white backdrop:bg-black/60">
 <div className="flex items-center justify-between border-b border-white/20 pb-3"><span className="font-serif text-xl">Maroon Oak Brokerage</span><button type="button" aria-label="Close menu" onClick={()=>setOpen(false)} className="min-h-12 min-w-12 text-3xl">×</button></div>
 <nav aria-label="Mobile navigation" className="flex flex-col py-3">{navItems.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined} onClick={()=>setOpen(false)} className={`border-b border-white/15 py-4 text-lg ${pathname===item.href?"text-gold":"text-white"}`}>{item.label}</Link>)}
 <a href={`tel:${siteConfig.phoneTel}`} className="mt-5 py-3 text-gold">{siteConfig.phoneDisplay}</a><Link href="/contact#quote" onClick={()=>setOpen(false)} className="mt-3 bg-gold p-4 text-center font-bold text-maroon">Get a Quote</Link></nav>
 </dialog></div>;
}
