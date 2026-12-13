import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export interface AdjustmentLine {productId:string;qty:number;rate:number}
export interface CreditNote {id:string;exceptionId:string;invoiceId:string;dealerId:string;amount:number;date:string;lines:AdjustmentLine[];status:'Draft';tally:'Pending'|'Synced'}
export interface ReturnStock {exceptionId:string;lines:AdjustmentLine[];date:string;confirmedBy:string}
export interface FollowUp {id:string;exceptionId:string;invoiceId:string;dealer:string;area:string;lines:AdjustmentLine[];deliveryInvoiceId:string;status:'Pending planning'|'Planned';tripId?:string}
interface State {credits:CreditNote[];returns:ReturnStock[];followUps:FollowUp[];addCredit:(c:CreditNote)=>void;syncCredit:(id:string)=>void;addReturn:(r:ReturnStock)=>void;addFollowUp:(f:FollowUp)=>void;assignFollowUp:(invoiceId:string,tripId:string)=>void}
export const useAdjustments=create<State>()(persist(set=>({credits:[],returns:[],followUps:[],addCredit:c=>set(s=>s.credits.some(x=>x.exceptionId===c.exceptionId)?{}:{credits:[c,...s.credits]}),syncCredit:id=>set(s=>({credits:s.credits.map(c=>c.id===id?{...c,tally:'Synced'}:c)})),addReturn:r=>set(s=>s.returns.some(x=>x.exceptionId===r.exceptionId)?{}:{returns:[r,...s.returns]}),addFollowUp:f=>set(s=>s.followUps.some(x=>x.exceptionId===f.exceptionId)?{}:{followUps:[f,...s.followUps]}),assignFollowUp:(invoiceId,tripId)=>set(s=>({followUps:s.followUps.map(f=>f.deliveryInvoiceId===invoiceId?{...f,status:'Planned',tripId}:f)}))}),{name:'distribution-demo-adjustments-v1'}));
export const returnedUnits=(id:string,returns:ReturnStock[])=>returns.reduce((n,r)=>n+r.lines.filter(l=>l.productId===id).reduce((sum,l)=>sum+l.qty,0),0);
