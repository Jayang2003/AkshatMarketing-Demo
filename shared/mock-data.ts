import type { Dealer, Product, Order, Status } from './types';
const areas = ['Maninagar','Naroda','Vastrapur','Satellite','Navrangpura','Bopal','Gota','Prahlad Nagar'];
const names = ['Shreeji','Krishna','Patel','Radhe','Shivam','Ambica','Mahavir','Ganesh','Arihant','Hari Om'];
const suffixes = ['Traders','Enterprise','Distributors','Mart'];
// Fictional contacts and balances; dealer IDs and names remain stable for saved orders.
const balances=[450000,284500,163750,97500,218000,54300,184000,79200,342500,129600,67500,3500,27600,114750,58500,32900,151200,42100,88000,136500,19400,63000,248750,46500,101200,73500,15800,82500,311000,38000,5600,143500,92000,23200,175000,47000,66500,12500,206000,37900];
const contacts=['Amit Shah','Nisha Patel','Rakesh Mehta','Kiran Desai','Priya Joshi','Vikas Shah','Neha Patel','Deepak Parmar','Hetal Mehta','Manish Soni','Pooja Trivedi','Jayesh Patel','Ritu Shah','Harsh Desai','Nitin Joshi','Rupal Soni','Yash Patel','Komal Shah','Bhavesh Mehta','Mira Joshi'];
export const dealers: Dealer[] = Array.from({length:40},(_,i)=>({id:`DL-${String(i+1).padStart(3,'0')}`,name:`${names[i%10]} ${suffixes[Math.floor(i/10)]}`,area:areas[i%8],contact:contacts[i%contacts.length],phone:`+91 90000 ${String(10001+i).padStart(5,'0')}`,outstanding:balances[i]}));

const models = [
 {name:'Ceiling Fan 1200 mm',model:'DM-CF1200',category:'Ceiling fans',base:1525},
 {name:'Remote Ceiling Fan 1200 mm',model:'DM-RF1200',category:'Remote-controlled fans',base:3050},
 {name:'Table Fan 400 mm',model:'DM-TF400',category:'Table fans',base:1800},
 {name:'Wall Fan 400 mm',model:'DM-WF400',category:'Wall fans',base:2025},
 {name:'Industrial Cooling Fan 24 inch',model:'DM-IF24',category:'Industrial cooling fans',base:6500},
 {name:'Air Cooler 50 L',model:'DM-AC50',category:'Air coolers',base:9350},
 {name:'Storage Geyser 15 L',model:'DM-GY15',category:'Geysers',base:5700},
 {name:'Water Pump 0.5 HP',model:'DM-WP05',category:'Pumps',base:4050},
 {name:'LED Panel Lamp 15 W',model:'DM-LED15',category:'Lighting and lamps',base:210},
 {name:'Round Wall Clock',model:'DM-WC01',category:'Wall clocks',base:415},
 {name:'Electric Kettle 1.5 L',model:'DM-EK15',category:'Kitchen appliances',base:1250},
 {name:'Mixer Grinder 750 W',model:'DM-MG750',category:'Home appliances',base:3400}
];
const colors=['White','Brown','Ivory','Black','Blue','Grey','Pearl White','Metallic Brown','Sand','Graphite'];
export const products: Product[] = Array.from({length:120},(_,i)=>{const model=models[i%models.length];const variant=Math.floor(i/models.length);const price=model.base;return {id:`PR-${i+1}`,name:`${model.name} - ${colors[variant]}`,model:model.model,category:model.category,color:colors[variant],sku:`SKU-${String(i+1).padStart(4,'0')}`,barcode:`8901234${String(i+1).padStart(6,'0')}`,price,min:Math.round(price*.95),max:Math.round(price*1.05),stock:12+(i*13)%240}});
export const executives = ['Aarav Patel','Priya Shah','Rahul Mehta','Neha Desai','Vivek Joshi','Riya Trivedi','Kunal Shah','Meera Patel'];
const statuses: Status[] = ['Pending','Approved','On Hold','Invoiced','Dispatched','Delivered'];
export const orders: Order[] = Array.from({length:60},(_,i)=>({id:`SO-${String(1048-i).padStart(4,'0')}`,dealer:dealers[i%40].name,executive:executives[i%8],date:`${String(12-i%12).padStart(2,'0')} Dec 2026`,items:[{productId:products[(i*2)%120].id,qty:2+(i%4),rate:products[(i*2)%120].price},{productId:products[(i*2+1)%120].id,qty:1+(i%3),rate:products[(i*2+1)%120].price}],amount:(2+i%4)*products[(i*2)%120].price+(1+i%3)*products[(i*2+1)%120].price,status:statuses[i%statuses.length]}));
export const currency = (n:number) => `Rs. ${n.toLocaleString('en-IN')}`;
