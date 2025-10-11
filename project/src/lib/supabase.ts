import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          company_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          company_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          company_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      datasets: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          file_url: string;
          row_count: number;
          columns: any;
          date_range_start: string | null;
          date_range_end: string | null;
          created_at: string;
        };
      };
      forecasts: {
        Row: {
          id: string;
          user_id: string;
          dataset_id: string;
          forecast_days: number;
          filters: any;
          results: any;
          status: string;
          created_at: string;
          completed_at: string | null;
        };
      };
      business_insights: {
        Row: {
          id: string;
          user_id: string;
          dataset_id: string | null;
          insights_data: any;
          generated_at: string;
        };
      };
    };
  };
};
