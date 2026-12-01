import type { ReactNode } from "react";
// Content stays visible without JavaScript, animation or intersection observers.
export default function Reveal({children,className=""}:{children:ReactNode;direction?:"up"|"left"|"right"|"none";delay?:number;className?:string}){return <div className={className}>{children}</div>;}
