import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { orders, products } from '../../shared/mock-data';
import type { Order, Status } from '../../shared/types';
export interface Rule { id:string; productId:string; min:number; max:number }
export interface Invoice { id:string; orderId:string; created:string; voucher:string }
interface SalesState { orders:Order[]; invoices:Invoice[]; rules:Rule[]; reasons:Record<string,string>; setStatus:(id:string,status:Status,reason?:string)=>void; convert:(id:string)=>void; saveRule:(rule:Rule)=>void }
export const useSales = create<SalesState>()(persist((set,get)=>({
 orders, invoices:orders.filter(o=>['Invoiced','Dispatched','Delivered'].includes(o.status)).map((o,i)=>({id:`INV-${String(2301+i)}`,orderId:o.id,created:o.date,voucher:`SV-${String(8451+i)}`})),
 rules:products.slice(0,12).map((p,i)=>({id:`R-${i+1}`,productId:p.id,min:p.min,max:p.max})), reasons:{},
 setStatus:(id,status,reason)=>set(s=>({orders:s.orders.map(o=>o.id===id?{...o,status}:o),reasons:reason?{...s.reasons,[id]:reason}:s.reasons})),
 convert:(id)=>{if(get().invoices.some(i=>i.orderId===id)) return; set(s=>({orders:s.orders.map(o=>o.id===id?{...o,status:'Invoiced'}:o),invoices:[{id:`INV-${2301+s.invoices.length}`,orderId:id,created:'12 Dec 2026',voucher:`SV-${8451+s.invoices.length}`},...s.invoices]}))},
 saveRule:(rule)=>set(s=>({rules:s.rules.some(r=>r.id===rule.id)?s.rules.map(r=>r.id===rule.id?rule:r):[rule,...s.rules]})),
}),{name:'vyaparflow-sales-v1'}));
