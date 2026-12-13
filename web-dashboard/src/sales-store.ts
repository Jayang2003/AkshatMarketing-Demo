import {deliverySeedOrders,deliverySeedInvoices} from '../../shared/delivery-seed';
﻿import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { orders, products } from '../../shared/mock-data';
import type { Order, Status } from '../../shared/types';
import {repairLegacyPriceRule} from '../../shared/price-rules';
import {creditSeedOrders} from '../../shared/credit-hold';
import type {ApprovalDecision} from '../../shared/workflow-types';
export interface Rule { id:string; productId:string; min:number; max:number }
const defaultRules=products.slice(0,12).map((p,i)=>({id:`R-${i+1}`,productId:p.id,min:p.min,max:p.max}));
export function migrateLegacyPriceRules(rules:Rule[]):Rule[]{return rules.map(repairLegacyPriceRule)}
export function nextInvoiceId(invoices:{id:string}[]){const numbers=invoices.map(i=>/^INV-(\d+)$/.exec(i.id)).filter((m):m is RegExpExecArray=>!!m).map(m=>Number(m[1]));return `INV-${Math.max(2300,...numbers)+1}`}
export interface Invoice { id:string; orderId:string; created:string; voucher:string; deliveryOnly?:boolean; sourceInvoice?:string }
interface SalesState { decisions:ApprovalDecision[]; orders:Order[]; invoices:Invoice[]; rules:Rule[]; reasons:Record<string,string>; setStatus:(id:string,status:Status,reason?:string)=>void; convert:(id:string)=>void; saveRule:(rule:Rule)=>void }
export const useSales = create<SalesState>()(persist((set,get)=>({
 decisions:[], orders:[...creditSeedOrders,...deliverySeedOrders,...orders], invoices:[...deliverySeedInvoices,...orders.filter(o=>['Invoiced','Dispatched','Delivered'].includes(o.status)).map((o,i)=>({id:`INV-${String(2301+i)}`,orderId:o.id,created:o.date,voucher:`SV-${String(8451+i)}`}))],
 rules:defaultRules.map(r=>({...r})), reasons:{},
 setStatus:(id,status,reason)=>set(s=>({orders:s.orders.map(o=>o.id===id?{...o,status}:o),reasons:reason?{...s.reasons,[id]:reason}:s.reasons})),
 convert:(id)=>{if(!get().orders.some(o=>o.id===id&&['Pending','Approved'].includes(o.status)))return;if(get().invoices.some(i=>i.orderId===id)) return; set(s=>({orders:s.orders.map(o=>o.id===id?{...o,status:'Invoiced'}:o),invoices:[{id:nextInvoiceId(s.invoices),orderId:id,created:'12 Dec 2026',voucher:`SV-${8451+s.invoices.length}`},...s.invoices]}))},
 saveRule:(rule)=>set(s=>({rules:s.rules.some(r=>r.id===rule.id)?s.rules.map(r=>r.id===rule.id?rule:r):[rule,...s.rules]})),
}),{name:'vyaparflow-sales-v1',merge:(persisted,current)=>{const saved=(persisted||{}) as Partial<SalesState>;const existing=Array.isArray(saved.orders)?saved.orders:current.orders;const ids=new Set(existing.map(o=>o.id));return {...current,...saved,orders:[...[...creditSeedOrders,...deliverySeedOrders].filter(o=>!ids.has(o.id)),...existing],invoices:[...deliverySeedInvoices.filter(i=>!(saved.invoices||[]).some(x=>x.id===i.id)),...(Array.isArray(saved.invoices)?saved.invoices:current.invoices.filter(i=>!i.id.startsWith('INV-DEL-')))],rules:Array.isArray(saved.rules)?migrateLegacyPriceRules(saved.rules):current.rules}}}));
