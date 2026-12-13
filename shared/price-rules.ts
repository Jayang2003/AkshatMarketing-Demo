import {products} from './mock-data';

// The first demo used these product IDs for groceries. Match only the exact old
// default range; other saved rules are intentional and must remain untouched.
const catalogDefaults=products.slice(0,12).map((p,i)=>({productId:p.id,id:`R-${i+1}`,min:Math.round(p.price*.95),max:Math.round(p.price*1.05)}));
export function repairLegacyPriceRule<T extends {id?:string;productId:string;min:number;max:number}>(rule:T):T {
 const index=catalogDefaults.findIndex(r=>r.productId===rule.productId&&(!rule.id||r.id===rule.id));
 if(index<0)return rule;
 const oldPrice=85+(index*37)%1100;
 if(rule.min!==Math.round(oldPrice*.9)||rule.max!==Math.round(oldPrice*1.1))return rule;
 return {...rule,min:catalogDefaults[index].min,max:catalogDefaults[index].max};
}
