export type Role = 'Admin / Owner' | 'Sales Manager' | 'Billing Operator' | 'Warehouse Manager' | 'Delivery Manager';
export type Status = 'Pending' | 'Approved' | 'Picking' | 'Invoiced' | 'Dispatched' | 'Delivered' | 'On Hold';
export interface Dealer { id: string; name: string; area: string; phone: string; outstanding: number }
export interface Product { id: string; name: string; sku: string; barcode: string; price: number; min: number; max: number; stock: number }
export interface Order { id: string; dealer: string; executive: string; date: string; amount: number; status: Status }
