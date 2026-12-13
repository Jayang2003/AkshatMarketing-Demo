import type {GuidedState} from '../../shared/GuidedDemo';
import {dealers,products} from '../../shared/mock-data';
import {useMobile,type DemoOrder} from './store';
export function applyGuidedMobile(s:GuidedState){if(!s.runId||s.step<1)return;const id=`SO-${s.runId.split('-')[0]}`;const state=useMobile.getState();const status=s.step>=10?'Delivered':s.step>=9?'Dispatched':s.step>=5?'Invoiced':s.step>=4?'Approved':s.step>=3?'On Hold':'Pending';const found=state.orders.find(o=>o.id===id);if(found?.status===status)return;const order:DemoOrder={id,dealer:dealers[0].name,executive:'Aarav Patel',date:'13 Dec 2026',amount:products[0].price,status,items:[{productId:'PR-1',qty:1,rate:products[0].price}],tally:'Demo sync'};useMobile.setState({orders:[order,...state.orders.filter(o=>o.id!==id)]})}
