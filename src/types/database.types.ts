export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
        };

        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };

        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };

        Relationships: [];
      };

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
          category_id: string | null;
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
          category_id?: string | null;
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
          category_id?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };

        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
    };

    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
