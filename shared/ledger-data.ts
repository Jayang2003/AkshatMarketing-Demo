import {dealers} from './mock-data';

export type CreditTerms = 15 | 30 | 45 | 'Cash';
export interface LedgerTransaction { date:string; age:number; reference:string; kind:'Bill'|'Receipt'|'Credit note'; debit:number; credit:number; balance:number }
export interface OpenBill {reference:string;date:string;age:number;remaining:number}
export interface LedgerAccount { openBills:OpenBill[]; dealerId:string; tradeName:string; accountName:string; area:string; contact:string; phone:string; outstanding:number; creditLimit:number; terms:CreditTerms; overdue:number; oldestBill:number; lastPayment:string; status:'On Hold'|'Overdue'|'Near limit'|'Current'|'Cash'; ageing:[number,number,number,number]; transactions:LedgerTransaction[] }
export const isoDateAtAge=(days:number)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-days);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const formatLedgerDate=(iso:string)=>{const [year,month,day]=iso.split('-').map(Number);return `${String(day).padStart(2,'0')} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month-1]} ${year}`};
export const ledgerAsOf=formatLedgerDate(isoDateAtAge(0));
const tradeNames=['Shreeji Electricals','Krishna Fan House','Patel Electrical Mart','Radhe Lighting Centre','Shivam Home Appliances','Ambica Electrical Traders','Mahavir Fan & Electricals','Ganesh Power House','Arihant Lighting Gallery','Hari Om Electricals','Shreeji Switchgear','Krishna Appliance Centre','Patel Fans & Pumps','Radhe Electrical Supply','Shivam Lighting House','Ambica Fan Centre','Mahavir Electricals','Ganesh Home Appliances','Arihant Power & Light','Hari Om Fan House','Shreeji Appliance Mart','Krishna Electrical Works','Patel Lighting Gallery','Radhe Fans & Appliances','Shivam Power Products','Ambica Switch House','Mahavir Home Electricals','Ganesh Fan Traders','Arihant Electrical Mart','Hari Om Lighting Centre','Shreeji Fan & Pump House','Krishna Power Traders','Patel Appliance Gallery','Radhe Switchgear','Shivam Electrical Mart','Ambica Lighting Studio','Mahavir Fan House','Ganesh Electrical Supply','Arihant Appliances','Hari Om Power Products'];
const oldest=[105,78,64,52,48,35,24,20,25,25,20,0,12,17,14,21,28,19,23,27,11,18,30,16,25,13,0,22,28,17,0,24,20,15,29,19,26,0,23,18];
const terms:CreditTerms[]=[30,30,45,30,30,15,30,30,30,30,30,'Cash',15,30,15,30,45,30,30,45,15,30,45,30,30,15,'Cash',30,45,30,'Cash',30,30,15,45,30,30,'Cash',30,30];
const dateAtAge=(days:number)=>formatLedgerDate(isoDateAtAge(days));
const historyAmounts=[85000,42500,12800,23500,6700,56000,9800,31500,49000,7600,18500,2500,72500,14900,35500];
export const ledgerAccounts:LedgerAccount[]=dealers.map((dealer,i)=>{
 const age=oldest[i],creditTerms=terms[i],balance=dealer.outstanding;
 const oldestOpen=Math.round(balance*.6),recentOpen=balance-oldestOpen;
 const payment=Math.max(2500,Math.round(balance*.18/100)*100);
 const recentAge=age===0?0:Math.min(age,7),paymentAge=age===0?0:Math.min(recentAge,2);
 const entries=[{date:dateAtAge(age),age,reference:`INV-${3401+i*2}`,kind:'Bill' as const,debit:oldestOpen,credit:0},{date:dateAtAge(recentAge),age:recentAge,reference:`INV-${3402+i*2}`,kind:'Bill' as const,debit:recentOpen+payment,credit:0},{date:dateAtAge(paymentAge),age:paymentAge,reference:`RC-${4101+i}`,kind:'Receipt' as const,debit:0,credit:payment}];
 if(i<historyAmounts.length){const historicAge=1+i*2;entries.push({date:dateAtAge(historicAge+1),age:historicAge+1,reference:`INV-H${3501+i}`,kind:'Bill',debit:historyAmounts[i],credit:0},{date:dateAtAge(historicAge),age:historicAge,reference:`RC-H${4201+i}`,kind:'Receipt',debit:0,credit:historyAmounts[i]})}for(let j=0;j<2;j++){const n=i*2+j, historicAge=31+((n*37+11)%59), amount=[2850,12900,24500,37800,56250,83500,117500,14800,69300,217500,47600,9200,181000][(n*7+i)%13]+(i%5)*125;entries.push({date:dateAtAge(historicAge+1),age:historicAge+1,reference:`INV-P${5000+n}`,kind:'Bill',debit:amount,credit:0},{date:dateAtAge(historicAge),age:historicAge,reference:`RC-${3100+n}`,kind:'Receipt',debit:0,credit:amount})}entries.sort((a,b)=>b.age-a.age||(a.kind==='Bill'&&b.kind==='Receipt'?-1:a.kind==='Receipt'&&b.kind==='Bill'?1:0));let running=0;const transactions=entries.map(entry=>({...entry,balance:running+=entry.debit-entry.credit}));
 const openBills=[{reference:`INV-${3401+i*2}`,date:dateAtAge(age),age,remaining:oldestOpen},{reference:`INV-${3402+i*2}`,date:dateAtAge(recentAge),age:recentAge,remaining:recentOpen}];
 const ageing:[number,number,number,number]=[0,0,0,0];for(const [days,amount] of [[age,oldestOpen],[recentAge,recentOpen]])ageing[days<=30?0:days<=60?1:days<=90?2:3]+=amount;
 const overdue=creditTerms==='Cash'?0:(age>creditTerms?oldestOpen:0)+(recentAge>creditTerms?recentOpen:0);
 const creditLimit=creditTerms==='Cash'?0:i>=6&&i<=10?Math.ceil(balance/0.92/1000)*1000:Math.ceil(balance*1.7/10000)*10000;
 const status=i<3?'On Hold':overdue?'Overdue':creditTerms==='Cash'?'Cash':balance/creditLimit>=.9?'Near limit':'Current';
 return {openBills,dealerId:dealer.id,tradeName:tradeNames[i],accountName:dealer.name,area:dealer.area,contact:dealer.contact,phone:dealer.phone,outstanding:balance,creditLimit,terms:creditTerms,overdue,oldestBill:age,lastPayment:dateAtAge(paymentAge),status,ageing,transactions};
});
