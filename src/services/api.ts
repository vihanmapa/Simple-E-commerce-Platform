import { supabase } from '../lib/supabase';

export interface Product {
    id: string;
    title: string;
    price: number;
    original_price?: number;
    image: string;
    category: string;
    description?: string;
    rating?: number;
    reviews?: number;
    images?: string[];
}

export const api = {
    products: {
        async list() {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data as Product[];
        },

        async get(id: string) {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            return data as Product;
        },

        async create(product: Omit<Product, 'id' | 'created_at'>) {
            const { data, error } = await supabase
                .from('products')
                .insert(product)
                .select()
                .single();

            if (error) throw error;
            return data as Product;
        },

        async update(id: string, product: Partial<Product>) {
            const { data, error } = await supabase
                .from('products')
                .update(product)
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            return data as Product;
        },

        async delete(id: string) {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', id);

            if (error) throw error;
        },

        async getByCategory(category: string) {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('category', category);

            if (error) throw error;
            return data as Product[];
        }
    },

    orders: {
        async create(order: any) {
            const { data, error } = await supabase
                .from('orders')
                .insert(order)
                .select()
                .single();

            if (error) throw error;
            return data;
        },

        async list(userId: string) {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data;
        }
    }
};
