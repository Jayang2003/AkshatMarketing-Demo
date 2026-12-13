import type {Trip} from './delivery-store';
export function nextTripId(trips:Pick<Trip,'id'>[],date=new Date()){const prefix=`TR-${String(date.getFullYear()).slice(-2)}${String(date.getMonth()+1).padStart(2,'0')}-`,used=trips.map(t=>t.id).filter(id=>id.startsWith(prefix)).map(id=>Number(id.slice(prefix.length))).filter(Number.isFinite),next=Math.max(0,...used)+1;return `${prefix}${String(next).padStart(3,'0')}`}
export const canonicalTripId=(id:string)=>/^TR-\d{4}-\d{3,}$/.test(id);
