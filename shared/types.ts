export type Role = 'Admin / Owner' | 'Sales Manager' | 'Billing Operator' | 'Warehouse Manager' | 'Delivery Manager';
export type Status = 'Pending' | 'Approved' | 'Picking' | 'Invoiced' | 'Dispatched' | 'Delivered' | 'On Hold' | 'Rejected';
export interface Dealer { id: string; name: string; area: string; phone: string; contact: string; outstanding: number }
export interface Product { id: string; name: string; sku: string; barcode: string; price: number; min: number; max: number; stock: number; model: string; category: string; color: string }
export interface OrderItem { productId: string; qty: number; rate: number }
export interface Order { id: string; dealer: string; executive: string; date: string; amount: number; status: Status; origin?: 'mobile' | 'retailer' | 'delivery'; items?: OrderItem[] }
