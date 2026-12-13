import {dealers,products,orders} from './mock-data';
import type {Order} from './types';
const areas=['Satellite','Bopal','Naroda','Maninagar','Navrangpura'];
const invoiced=orders.filter(o=>['Invoiced','Dispatched','Delivered'].includes(o.status));
const existingAreas=['Invoiced','Dispatched','Delivered'].map(status=>dealers.find(d=>d.name===invoiced.find(o=>o.status===status)?.dealer)?.area||'Satellite');
const assignedAreas=[...existingAreas.flatMap(a=>[a,a,a]),...['Maninagar','Bopal','Naroda'].flatMap(a=>[a,a,a,a])];
export const deliverySeedOrders:Order[]=Array.from({length:51},(_,i)=>{const area=i<21?assignedAreas[i]:areas[(i-21)%5],list=dealers.filter(d=>d.area===area),dealer=list[(Math.floor(i/5)*3+1)%list.length],product=products[(i*7)%products.length],qty=3+(i*7)%10,status=i<3?'Invoiced':i<5?'Delivered':i<6?'Dispatched':i<9?'Delivered':i<13?'Delivered':i<17?'Delivered':i<21?'Invoiced':'Invoiced';return {id:`SO-DEL-${String(i+1).padStart(3,'0')}`,dealer:dealer.name,executive:'Aarav Patel',date:`${String(1+i%12).padStart(2,'0')} Dec 2026`,items:[{productId:product.id,qty,rate:product.price}],amount:qty*product.price,status}});
export const deliverySeedInvoices=deliverySeedOrders.map((o,i)=>({id:`INV-DEL-${String(i+1).padStart(3,'0')}`,orderId:o.id,created:o.date,voucher:`SV-DEL-${String(i+1).padStart(3,'0')}`}));
