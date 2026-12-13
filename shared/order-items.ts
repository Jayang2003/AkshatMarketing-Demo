import {products} from './mock-data';
import type {Order,OrderItem} from './types';
export function orderItems(order:Order):OrderItem[]{if(order.items?.length)return order.items;const index=Number(order.id.slice(-2));const product=products[Number.isFinite(index)?index%products.length:0];return [{productId:product.id,qty:1,rate:order.amount}]}
export function itemProduct(id:string){return products.find(p=>p.id===id)}
