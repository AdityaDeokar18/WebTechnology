export interface Product {
    id: string;
    name: string;
    category: 'Electronics' | 'Office' | 'Apparel';
    price: number;
    timestamp: number;
}

export type NewProductPayload = Omit<Product, 'id' | 'timestamp'>;
