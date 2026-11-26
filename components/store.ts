'use client';
import {create} from 'zustand';import {persist} from 'zustand/middleware';import {initial,Item} from '@/data/cafe';
export type Request={id:string;kind:string;details:Record<string,unknown>;status:string};
type State={items:Item[];requests:Request[];save:(item:Item)=>void;remove:(id:string)=>void;submit:(kind:string,details:Record<string,unknown>)=>void;status:(id:string,status:string)=>void};
export const useCafe=create<State>()(persist((set)=>({items:initial,requests:[],save:item=>set(s=>({items:[...s.items.filter(i=>i.id!==item.id),item]})),remove:id=>set(s=>({items:s.items.filter(i=>i.id!==id)})),submit:(kind,details)=>set(s=>({requests:[{id:crypto.randomUUID(),kind,details,status:'New'},...s.requests]})),status:(id,status)=>set(s=>({requests:s.requests.map(r=>r.id===id?{...r,status}:r)}))}),{name:'lol-cafe-demo',skipHydration:true}));
