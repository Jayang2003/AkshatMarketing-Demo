import {ledgerAccounts,isoDateAtAge,type LedgerAccount} from '../../shared/ledger-data';
import {executives} from '../../shared/mock-data';
import {deriveLedgerAccount,labelToIso,sampleReceipts,type Receipt} from './receipts-store';
export type Filters={from:string;to:string;executive:string;dealer:string;area:string;method:string;status:string;age:number|null};
export const assigned=(id:string)=>executives[Math.max(0,ledgerAccounts.findIndex(a=>a.dealerId===id))%executives.length];
export const total=(rows:Receipt[])=>rows.filter(r=>r.status==='Received').reduce((n,r)=>n+r.amount,0);
export function period(name:string,today=isoDateAtAge(0)){const d=new Date(today+'T12:00:00Z'),year=d.getUTCFullYear(),month=d.getUTCMonth();let start=new Date(d),end=new Date(d);if(name==='This week')start.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);if(name==='This month')start=new Date(Date.UTC(year,month,1,12));if(name==='Last month'){start=new Date(Date.UTC(year,month-1,1,12));end=new Date(Date.UTC(year,month,0,12))}if(name==='This quarter')start=new Date(Date.UTC(year,Math.floor(month/3)*3,1,12));return {from:start.toISOString().slice(0,10),to:end.toISOString().slice(0,10)}}
export function collectionReport(saved:Receipt[],targets:Record<string,number>,f:Filters){
 const all=[...sampleReceipts,...saved], derived=ledgerAccounts.map(a=>deriveLedgerAccount(a,saved));
 const matchAccount=(a:LedgerAccount)=> (f.dealer==='All'||a.dealerId===f.dealer)&&(f.area==='All'||a.area===f.area)&&(f.executive==='All'||assigned(a.dealerId)===f.executive)&&(f.age===null||a.ageing[f.age]>0);
 let accounts=derived.filter(matchAccount);
 const accountIds=new Set(accounts.map(a=>a.dealerId));
 const base=(r:Receipt)=>accountIds.has(r.dealerId)&&(f.executive==='All'||r.collectedBy===f.executive)&&(f.method==='All'||r.method===f.method)&&(f.status==='All'||r.status===f.status);
 const candidates=all.filter(base),rows=candidates.filter(r=>r.date>=f.from&&r.date<=f.to),received=rows.filter(r=>r.status==='Received');
 if(f.method!=='All'||f.status!=='All'){const ids=new Set(rows.map(r=>r.dealerId));accounts=accounts.filter(a=>ids.has(a.dealerId))}
 const sum=(fn:(a:LedgerAccount)=>number)=>accounts.reduce((n,a)=>n+fn(a),0);
 const ageing=[0,1,2,3].map(i=>f.age!==null&&f.age!==i?0:sum(a=>a.ageing[i]));
 const outstanding=ageing.reduce((a,b)=>a+b,0),overdue=sum(a=>f.age===null?a.overdue:a.openBills.filter(b=>{const bucket=b.age<=30?0:b.age<=60?1:b.age<=90?2:3;return bucket===f.age&&a.terms!=='Cash'&&b.age>a.terms}).reduce((n,b)=>n+b.remaining,0));
 const start=new Date(f.from+'T00:00:00Z'),end=new Date(f.to+'T00:00:00Z'),days=Math.max(1,Math.round((+end-+start)/86400000)+1),pEnd=new Date(+start-86400000).toISOString().slice(0,10),pStart=new Date(+start-days*86400000).toISOString().slice(0,10);
 const previous=total(candidates.filter(r=>r.date>=pStart&&r.date<=pEnd));
 const relevantExecutives=f.executive==='All'?executives:[f.executive];const target=relevantExecutives.reduce((n,e)=>{const assignedCount=derived.filter(a=>assigned(a.dealerId)===e).length;const scopedCount=accounts.filter(a=>assigned(a.dealerId)===e).length;return n+(targets[e]||0)*(assignedCount?scopedCount/assignedCount:0)},0)*days/30;
 const due=sum(a=>a.transactions.filter(t=>t.kind==='Bill').reduce((n,t)=>{const d=new Date(labelToIso(t.date)+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+(a.terms==='Cash'?0:a.terms));const date=d.toISOString().slice(0,10);return n+(date>=f.from&&date<=f.to?t.debit:0)},0));
 const previousRows=candidates.filter(r=>r.date>=pStart&&r.date<=pEnd&&r.status==='Received');return {rows,received,previousRows,accounts,ageing,outstanding,overdue,collected:total(rows),target,due,previous,days,pStart,pEnd};
}

export function csvRows(headers:string[],rows:string[][]){return [headers,...rows].map(row=>row.map(value=>`"${value.replace(/"/g,'""')}"`).join(',')).join('\r\n')}
