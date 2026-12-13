import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Badge} from '../../shared/components';
import {useSales} from './sales-store';
import {useOps} from './operations-store';
import {useReceipts} from './receipts-store';
import {useFulfillment} from './fulfillment-store';
import {useDelivery} from './delivery-store';
import {deliveryStops} from './delivery-planning';
import {tripView} from './route-view';
export function ProofStopSummary(){const [params,setParams]=useSearchParams(),{trips}=useDelivery(),{invoices,orders}=useSales(),{unlocked}=useOps(),{receipts}=useReceipts(),{arrivals,notes,counts,proofs}=useFulfillment(),trip=trips.find(t=>t.id===params.get('trip')||t.legacyId===params.get('trip'));const stops=deliveryStops(invoices,orders,unlocked,trips,receipts),view=trip&&tripView(trip,stops,arrivals,notes,counts,proofs);return <div className="proof-stop-summary"><label className="planner-label">Trip<select value={trip?.id||''} onChange={e=>setParams(e.target.value?{trip:e.target.value}:{})}><option value="">All proofs</option>{trips.map(t=><option value={t.id} key={t.id}>{t.id} · {t.area}</option>)}</select></label>{view&&<><p>{view.done} of {view.total} stops delivered · <Link to={`/route-on-map?trip=${encodeURIComponent(view.trip.id)}`}>Open route</Link></p><div className="table-wrap"><table><thead><tr><th>STOP</th><th>INVOICE</th><th>STATUS</th><th>PROOF</th></tr></thead><tbody>{view.stops.map((s,i)=><tr key={s.id}><td>{i+1} · {s.dealer}</td><td>{s.id}</td><td><Badge tone={s.status==='Delivered'?'success':s.status==='Problem'?'danger':'warning'}>{s.status}</Badge></td><td>{s.proof?'Available':'Not recorded'}</td></tr>)}</tbody></table></div></>}</div>}
