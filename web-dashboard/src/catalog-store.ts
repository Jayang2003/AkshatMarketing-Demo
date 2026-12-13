import {create} from 'zustand';import {persist} from 'zustand/middleware';import type {Product} from '../../shared/types';
export interface LocalModel extends Product {photo?:string}
interface CatalogState {models:LocalModel[];save:(item:LocalModel)=>void}
export const useCatalog=create<CatalogState>()(persist(set=>({models:[],save:item=>set(s=>({models:s.models.some(x=>x.id===item.id)?s.models.map(x=>x.id===item.id?item:x):[item,...s.models]}))}),{name:'akshat-local-models-v1'}));
