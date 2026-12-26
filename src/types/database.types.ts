export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          discount_price: number | null;
          image_urls: string[];
          sizes: string[];
          colors: string[];
          stock: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };

        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          price: number;
          discount_price?: number | null;
          image_urls?: string[];
          sizes?: string[];
          colors?: string[];
          stock?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };

        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          price?: number;
          discount_price?: number | null;
          image_urls?: string[];
          sizes?: string[];
          colors?: string[];
          stock?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };

        Relationships: [];
      };
    };

    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
