export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ac_nominations: {
        Row: {
          created_at: string
          household_size: number | null
          id: string
          nomination_type: string
          nominator_consent: boolean
          nominator_email: string
          nominator_name: string
          nominator_phone: string
          nominee_address: string | null
          nominee_consent: boolean
          nominee_name: string | null
          nominee_phone: string | null
          org_id: string | null
          story: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          household_size?: number | null
          id?: string
          nomination_type: string
          nominator_consent?: boolean
          nominator_email: string
          nominator_name: string
          nominator_phone: string
          nominee_address?: string | null
          nominee_consent?: boolean
          nominee_name?: string | null
          nominee_phone?: string | null
          org_id?: string | null
          story: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          household_size?: number | null
          id?: string
          nomination_type?: string
          nominator_consent?: boolean
          nominator_email?: string
          nominator_name?: string
          nominator_phone?: string
          nominee_address?: string | null
          nominee_consent?: boolean
          nominee_name?: string | null
          nominee_phone?: string | null
          org_id?: string | null
          story?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ac_nominations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      account_deletion_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_full_name: string | null
          actor_role: string
          actor_user_id: string
          created_at: string
          details: NonNullable<Json>
          id: string
          org_id: string | null
          org_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_full_name?: string | null
          actor_role: string
          actor_user_id: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          org_id?: string | null
          org_name?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_full_name?: string | null
          actor_role?: string
          actor_user_id?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          org_id?: string | null
          org_name?: string | null
        }
        Relationships: []
      }
      agent_activities: {
        Row: {
          activity_type: Database["public"]["Enums"]["activity_type"]
          client_name: string | null
          completed_at: string | null
          created_at: string
          deal_id: string | null
          duration_minutes: number | null
          id: string
          notes: string | null
          org_id: string | null
          scheduled_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: Database["public"]["Enums"]["activity_type"]
          client_name?: string | null
          completed_at?: string | null
          created_at?: string
          deal_id?: string | null
          duration_minutes?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          scheduled_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_type?: Database["public"]["Enums"]["activity_type"]
          client_name?: string | null
          completed_at?: string | null
          created_at?: string
          deal_id?: string | null
          duration_minutes?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          scheduled_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_claude_profiles: {
        Row: {
          agent_id: string
          assistant_intro: string | null
          bio: string | null
          created_at: string
          goals: Json | null
          id: string
          org_id: string | null
          synced_at: string
          tasks: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          assistant_intro?: string | null
          bio?: string | null
          created_at?: string
          goals?: Json | null
          id?: string
          org_id?: string | null
          synced_at?: string
          tasks?: Json | null
          updated_at?: string
        }
        Update: {
          agent_id?: string
          assistant_intro?: string | null
          bio?: string | null
          created_at?: string
          goals?: Json | null
          id?: string
          org_id?: string | null
          synced_at?: string
          tasks?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_claude_profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_documents: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          org_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_fub_prefs: {
        Row: {
          created_at: string
          default_stage: string | null
          org_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_stage?: string | null
          org_id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          default_stage?: string | null
          org_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_goal_audit: {
        Row: {
          agent_user_id: string
          changed_by: string
          created_at: string
          field: string
          id: string
          new_value: string | null
          old_value: string | null
          org_id: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          agent_user_id: string
          changed_by: string
          created_at?: string
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id?: string | null
          year?: number | null
        }
        Update: {
          agent_user_id?: string
          changed_by?: string
          created_at?: string
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id?: string | null
          year?: number | null
        }
        Relationships: []
      }
      agent_goals: {
        Row: {
          category: string
          created_at: string
          current_value: number
          end_date: string | null
          goal_type: string
          id: string
          org_id: string | null
          period: string
          start_date: string
          target_value: number
          updated_at: string
          user_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          current_value?: number
          end_date?: string | null
          goal_type: string
          id?: string
          org_id?: string | null
          period?: string
          start_date?: string
          target_value: number
          updated_at?: string
          user_id: string
          year?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          current_value?: number
          end_date?: string | null
          goal_type?: string
          id?: string
          org_id?: string | null
          period?: string
          start_date?: string
          target_value?: number
          updated_at?: string
          user_id?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_goals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_google_drive_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          google_email: string | null
          refresh_token: string | null
          scope: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          google_email?: string | null
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          google_email?: string | null
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_qr_leads: {
        Row: {
          agent_id: string
          created_at: string
          email: string | null
          first_name: string
          id: string
          intent: string | null
          last_name: string | null
          org_id: string | null
          phone: string | null
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          intent?: string | null
          last_name?: string | null
          org_id?: string | null
          phone?: string | null
          source?: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          intent?: string | null
          last_name?: string | null
          org_id?: string | null
          phone?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_qr_leads_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      app_settings: {
        Row: {
          created_at: string
          id: string
          key: string
          org_id: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          org_id?: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          org_id?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      appointment_records: {
        Row: {
          appointment_date: string
          appointment_type: string
          contact_name: string
          created_at: string
          fub_contact_id: number | null
          id: string
          notes: string | null
          org_id: string | null
          outcome: string | null
          updated_at: string
          user_id: string
          week_start_date: string
          weekly_411_id: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          appointment_type?: string
          contact_name: string
          created_at?: string
          fub_contact_id?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          outcome?: string | null
          updated_at?: string
          user_id: string
          week_start_date: string
          weekly_411_id?: string | null
        }
        Update: {
          appointment_date?: string
          appointment_type?: string
          contact_name?: string
          created_at?: string
          fub_contact_id?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          outcome?: string | null
          updated_at?: string
          user_id?: string
          week_start_date?: string
          weekly_411_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_records_weekly_411_id_fkey"
            columns: ["weekly_411_id"]
            isOneToOne: false
            referencedRelation: "weekly_411"
            referencedColumns: ["id"]
          },
        ]
      }
      asana_settings: {
        Row: {
          created_at: string
          enabled: boolean
          field_mappings: NonNullable<Json>
          id: string
          org_id: string | null
          projects: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          field_mappings?: NonNullable<Json>
          id?: string
          org_id?: string | null
          projects?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          field_mappings?: NonNullable<Json>
          id?: string
          org_id?: string | null
          projects?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asana_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      business_planning_reflections: {
        Row: {
          biggest_bottleneck: string | null
          confidence: number | null
          created_at: string
          id: string
          org_id: string | null
          quarter: number
          stress: number | null
          updated_at: string
          user_id: string
          what_avoiding: string | null
          wins_ytd: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          biggest_bottleneck?: string | null
          confidence?: number | null
          created_at?: string
          id?: string
          org_id?: string | null
          quarter: number
          stress?: number | null
          updated_at?: string
          user_id: string
          what_avoiding?: string | null
          wins_ytd?: string | null
          year?: number
        }
        Update: {
          biggest_bottleneck?: string | null
          confidence?: number | null
          created_at?: string
          id?: string
          org_id?: string | null
          quarter?: number
          stress?: number | null
          updated_at?: string
          user_id?: string
          what_avoiding?: string | null
          wins_ytd?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "business_planning_reflections_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_accounts: {
        Row: {
          assigned_agent_id: string | null
          claimed_at: string | null
          client_type: string | null
          created_at: string
          drive_folder_id: string | null
          email: string
          fub_person_id: number | null
          full_name: string | null
          id: string
          invite_expires_at: string | null
          invite_token: string | null
          invite_used_at: string | null
          invited_at: string | null
          invited_by: string | null
          org_id: string | null
          phone: string | null
          slack_channel_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_agent_id?: string | null
          claimed_at?: string | null
          client_type?: string | null
          created_at?: string
          drive_folder_id?: string | null
          email: string
          fub_person_id?: number | null
          full_name?: string | null
          id?: string
          invite_expires_at?: string | null
          invite_token?: string | null
          invite_used_at?: string | null
          invited_at?: string | null
          invited_by?: string | null
          org_id?: string | null
          phone?: string | null
          slack_channel_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          assigned_agent_id?: string | null
          claimed_at?: string | null
          client_type?: string | null
          created_at?: string
          drive_folder_id?: string | null
          email?: string
          fub_person_id?: number | null
          full_name?: string | null
          id?: string
          invite_expires_at?: string | null
          invite_token?: string | null
          invite_used_at?: string | null
          invited_at?: string | null
          invited_by?: string | null
          org_id?: string | null
          phone?: string | null
          slack_channel_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_accounts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_documents: {
        Row: {
          client_name: string
          created_at: string
          deal_id: string | null
          description: string | null
          document_type: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          fub_person_id: number | null
          id: string
          org_id: string | null
          title: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          deal_id?: string | null
          description?: string | null
          document_type?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          fub_person_id?: number | null
          id?: string
          org_id?: string | null
          title: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          client_name?: string
          created_at?: string
          deal_id?: string | null
          description?: string | null
          document_type?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          fub_person_id?: number | null
          id?: string
          org_id?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_messages: {
        Row: {
          client_account_id: string
          created_at: string
          id: string
          message: string
          org_id: string | null
          read_at: string | null
          sender_id: string
          sender_type: string
        }
        ComputedFields: never
        Insert: {
          client_account_id: string
          created_at?: string
          id?: string
          message: string
          org_id?: string | null
          read_at?: string | null
          sender_id: string
          sender_type: string
        }
        Update: {
          client_account_id?: string
          created_at?: string
          id?: string
          message?: string
          org_id?: string | null
          read_at?: string | null
          sender_id?: string
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_messages_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_messages_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "client_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_tasks: {
        Row: {
          assigned_by: string
          client_account_id: string
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          is_internal: boolean
          notes: string | null
          org_id: string | null
          property_id: string | null
          status: string
          title: string
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          client_account_id: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_internal?: boolean
          notes?: string | null
          org_id?: string | null
          property_id?: string | null
          status?: string
          title: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          assigned_by?: string
          client_account_id?: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_internal?: boolean
          notes?: string | null
          org_id?: string | null
          property_id?: string | null
          status?: string
          title?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_tasks_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_tasks_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "client_tasks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_tasks_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_tasks_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "client_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      client_transactions: {
        Row: {
          acceptance_date: string | null
          agent_id: string
          appraisal_date: string | null
          client_account_id: string
          closing_date: string | null
          created_at: string
          deal_id: string | null
          drive_folder_id: string | null
          financing_deadline: string | null
          fub_deal_id: number | null
          id: string
          inspection_date: string | null
          list_price: number | null
          offer_date: string | null
          org_id: string | null
          property_address: string
          property_description: string | null
          property_photos: Json | null
          sale_price: number | null
          status: string
          transaction_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acceptance_date?: string | null
          agent_id: string
          appraisal_date?: string | null
          client_account_id: string
          closing_date?: string | null
          created_at?: string
          deal_id?: string | null
          drive_folder_id?: string | null
          financing_deadline?: string | null
          fub_deal_id?: number | null
          id?: string
          inspection_date?: string | null
          list_price?: number | null
          offer_date?: string | null
          org_id?: string | null
          property_address: string
          property_description?: string | null
          property_photos?: Json | null
          sale_price?: number | null
          status?: string
          transaction_type?: string
          updated_at?: string
        }
        Update: {
          acceptance_date?: string | null
          agent_id?: string
          appraisal_date?: string | null
          client_account_id?: string
          closing_date?: string | null
          created_at?: string
          deal_id?: string | null
          drive_folder_id?: string | null
          financing_deadline?: string | null
          fub_deal_id?: number | null
          id?: string
          inspection_date?: string | null
          list_price?: number | null
          offer_date?: string | null
          org_id?: string | null
          property_address?: string
          property_description?: string | null
          property_photos?: Json | null
          sale_price?: number | null
          status?: string
          transaction_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_transactions_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_transactions_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "client_transactions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cma_generations: {
        Row: {
          created_at: string
          id: string
          org_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cma_generations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cma_import_logs: {
        Row: {
          cma_report_id: string | null
          cma_source_url: string | null
          comps_imported: number
          comps_partial: number
          comps_skipped: number
          created_at: string
          estimated_page_count: number | null
          extraction_duration_ms: number | null
          extraction_passes: number
          file_name: string | null
          file_size_bytes: number | null
          id: string
          org_id: string | null
          raw_text_length: number | null
          skip_reasons: NonNullable<Json>
          source_type: string | null
          total_blocks_detected: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cma_report_id?: string | null
          cma_source_url?: string | null
          comps_imported?: number
          comps_partial?: number
          comps_skipped?: number
          created_at?: string
          estimated_page_count?: number | null
          extraction_duration_ms?: number | null
          extraction_passes?: number
          file_name?: string | null
          file_size_bytes?: number | null
          id?: string
          org_id?: string | null
          raw_text_length?: number | null
          skip_reasons?: NonNullable<Json>
          source_type?: string | null
          total_blocks_detected?: number
          user_id: string
        }
        Update: {
          cma_report_id?: string | null
          cma_source_url?: string | null
          comps_imported?: number
          comps_partial?: number
          comps_skipped?: number
          created_at?: string
          estimated_page_count?: number | null
          extraction_duration_ms?: number | null
          extraction_passes?: number
          file_name?: string | null
          file_size_bytes?: number | null
          id?: string
          org_id?: string | null
          raw_text_length?: number | null
          skip_reasons?: NonNullable<Json>
          source_type?: string | null
          total_blocks_detected?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cma_import_logs_cma_report_id_fkey"
            columns: ["cma_report_id"]
            isOneToOne: false
            referencedRelation: "cma_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_import_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cma_portal_sends: {
        Row: {
          created_at: string
          document_id: string | null
          id: string
          org_id: string
          portal_id: string
          property_address: string | null
          property_id: string | null
          report_id: string
          sent_by: string | null
          updated_at: string
          version_group_id: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id?: string | null
          id?: string
          org_id?: string
          portal_id: string
          property_address?: string | null
          property_id?: string | null
          report_id: string
          sent_by?: string | null
          updated_at?: string
          version_group_id?: string | null
          version_number?: number
        }
        Update: {
          created_at?: string
          document_id?: string | null
          id?: string
          org_id?: string
          portal_id?: string
          property_address?: string | null
          property_id?: string | null
          report_id?: string
          sent_by?: string | null
          updated_at?: string
          version_group_id?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "cma_portal_sends_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "portal_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_portal_sends_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_portal_sends_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "cma_portal_sends_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_portal_sends_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "cma_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      cma_reports: {
        Row: {
          above_grade_sqft: number | null
          active_listings: number | null
          adjustment_observations: Json | null
          agent_notes: string | null
          ai_raw_response: Json | null
          analysis_error: string | null
          analysis_started_at: string | null
          analysis_status: string | null
          approval_status: string
          approved_executive_summary: string | null
          approved_market_conditions: string | null
          approved_objections: string | null
          approved_price_narrative: string | null
          approved_risk_flags: string | null
          approved_strategy: string | null
          approved_talking_points: string | null
          approx_sqft: number | null
          avg_days_on_market: number | null
          bathrooms: string | null
          bedrooms: string | null
          build_year: number | null
          city_area: string
          cma_grade: string | null
          cma_pdf_name: string | null
          cma_pdf_path: string | null
          cma_source_url: string | null
          comp_price_anomaly_confirmed_at: string | null
          comp_price_anomaly_confirmed_by: string | null
          comp_price_anomaly_note: string | null
          condition: string | null
          cover_photo_index: number | null
          created_at: string
          equity_gain_high: number | null
          equity_gain_low: number | null
          equity_recalc_count: number
          extracted_comps: Json | null
          feature_adjustments: NonNullable<Json>
          final_list_price: number | null
          final_sold_price: number | null
          finished_basement_sqft: number | null
          fub_automation_log: NonNullable<Json>
          fub_person_id: number | null
          fub_person_name: string | null
          garage: string | null
          id: string
          improvements_invested: number | null
          improvements_list: NonNullable<Json>
          intended_list_date: string | null
          key_features: NonNullable<Json>
          last_edited_by: string | null
          last_equity_update: string | null
          lifecycle_history: NonNullable<Json>
          listing_active_at: string | null
          listing_signed_at: string | null
          listing_sold_at: string | null
          listing_status: string
          lost_reason: string | null
          market_narrative: string | null
          market_notes: string | null
          market_shift_detected: boolean
          median_sale_price: number | null
          months_of_inventory: number | null
          org_id: string | null
          portal_account_id: string | null
          portal_document_id: string | null
          portal_sent_at: string | null
          prev_avg_days_on_market: number | null
          prev_median_sale_price: number | null
          price_per_sqft_cross_check: Json | null
          pricing_band_high: number | null
          pricing_band_low: number | null
          pricing_band_recommended: number | null
          pricing_confidence: string | null
          property_address: string
          property_type: string
          purchase_date: string | null
          purchase_price: number | null
          risk_flags: Json | null
          sale_to_list_ratio: number | null
          seller_objections: Json | null
          sold_listings: number | null
          stats_date_range: string | null
          stats_method: string | null
          stats_pasted_text: string | null
          stats_pdf_path: string | null
          strategy_recommendation: string | null
          subject_photos: Json | null
          talking_points: Json | null
          target_list_price: number | null
          updated_at: string
          user_id: string
          valuation_scenarios: Json | null
          version_number: number
          weak_comp_alerts: Json | null
        }
        ComputedFields: never
        Insert: {
          above_grade_sqft?: number | null
          active_listings?: number | null
          adjustment_observations?: Json | null
          agent_notes?: string | null
          ai_raw_response?: Json | null
          analysis_error?: string | null
          analysis_started_at?: string | null
          analysis_status?: string | null
          approval_status?: string
          approved_executive_summary?: string | null
          approved_market_conditions?: string | null
          approved_objections?: string | null
          approved_price_narrative?: string | null
          approved_risk_flags?: string | null
          approved_strategy?: string | null
          approved_talking_points?: string | null
          approx_sqft?: number | null
          avg_days_on_market?: number | null
          bathrooms?: string | null
          bedrooms?: string | null
          build_year?: number | null
          city_area: string
          cma_grade?: string | null
          cma_pdf_name?: string | null
          cma_pdf_path?: string | null
          cma_source_url?: string | null
          comp_price_anomaly_confirmed_at?: string | null
          comp_price_anomaly_confirmed_by?: string | null
          comp_price_anomaly_note?: string | null
          condition?: string | null
          cover_photo_index?: number | null
          created_at?: string
          equity_gain_high?: number | null
          equity_gain_low?: number | null
          equity_recalc_count?: number
          extracted_comps?: Json | null
          feature_adjustments?: NonNullable<Json>
          final_list_price?: number | null
          final_sold_price?: number | null
          finished_basement_sqft?: number | null
          fub_automation_log?: NonNullable<Json>
          fub_person_id?: number | null
          fub_person_name?: string | null
          garage?: string | null
          id?: string
          improvements_invested?: number | null
          improvements_list?: NonNullable<Json>
          intended_list_date?: string | null
          key_features?: NonNullable<Json>
          last_edited_by?: string | null
          last_equity_update?: string | null
          lifecycle_history?: NonNullable<Json>
          listing_active_at?: string | null
          listing_signed_at?: string | null
          listing_sold_at?: string | null
          listing_status?: string
          lost_reason?: string | null
          market_narrative?: string | null
          market_notes?: string | null
          market_shift_detected?: boolean
          median_sale_price?: number | null
          months_of_inventory?: number | null
          org_id?: string | null
          portal_account_id?: string | null
          portal_document_id?: string | null
          portal_sent_at?: string | null
          prev_avg_days_on_market?: number | null
          prev_median_sale_price?: number | null
          price_per_sqft_cross_check?: Json | null
          pricing_band_high?: number | null
          pricing_band_low?: number | null
          pricing_band_recommended?: number | null
          pricing_confidence?: string | null
          property_address: string
          property_type?: string
          purchase_date?: string | null
          purchase_price?: number | null
          risk_flags?: Json | null
          sale_to_list_ratio?: number | null
          seller_objections?: Json | null
          sold_listings?: number | null
          stats_date_range?: string | null
          stats_method?: string | null
          stats_pasted_text?: string | null
          stats_pdf_path?: string | null
          strategy_recommendation?: string | null
          subject_photos?: Json | null
          talking_points?: Json | null
          target_list_price?: number | null
          updated_at?: string
          user_id: string
          valuation_scenarios?: Json | null
          version_number?: number
          weak_comp_alerts?: Json | null
        }
        Update: {
          above_grade_sqft?: number | null
          active_listings?: number | null
          adjustment_observations?: Json | null
          agent_notes?: string | null
          ai_raw_response?: Json | null
          analysis_error?: string | null
          analysis_started_at?: string | null
          analysis_status?: string | null
          approval_status?: string
          approved_executive_summary?: string | null
          approved_market_conditions?: string | null
          approved_objections?: string | null
          approved_price_narrative?: string | null
          approved_risk_flags?: string | null
          approved_strategy?: string | null
          approved_talking_points?: string | null
          approx_sqft?: number | null
          avg_days_on_market?: number | null
          bathrooms?: string | null
          bedrooms?: string | null
          build_year?: number | null
          city_area?: string
          cma_grade?: string | null
          cma_pdf_name?: string | null
          cma_pdf_path?: string | null
          cma_source_url?: string | null
          comp_price_anomaly_confirmed_at?: string | null
          comp_price_anomaly_confirmed_by?: string | null
          comp_price_anomaly_note?: string | null
          condition?: string | null
          cover_photo_index?: number | null
          created_at?: string
          equity_gain_high?: number | null
          equity_gain_low?: number | null
          equity_recalc_count?: number
          extracted_comps?: Json | null
          feature_adjustments?: NonNullable<Json>
          final_list_price?: number | null
          final_sold_price?: number | null
          finished_basement_sqft?: number | null
          fub_automation_log?: NonNullable<Json>
          fub_person_id?: number | null
          fub_person_name?: string | null
          garage?: string | null
          id?: string
          improvements_invested?: number | null
          improvements_list?: NonNullable<Json>
          intended_list_date?: string | null
          key_features?: NonNullable<Json>
          last_edited_by?: string | null
          last_equity_update?: string | null
          lifecycle_history?: NonNullable<Json>
          listing_active_at?: string | null
          listing_signed_at?: string | null
          listing_sold_at?: string | null
          listing_status?: string
          lost_reason?: string | null
          market_narrative?: string | null
          market_notes?: string | null
          market_shift_detected?: boolean
          median_sale_price?: number | null
          months_of_inventory?: number | null
          org_id?: string | null
          portal_account_id?: string | null
          portal_document_id?: string | null
          portal_sent_at?: string | null
          prev_avg_days_on_market?: number | null
          prev_median_sale_price?: number | null
          price_per_sqft_cross_check?: Json | null
          pricing_band_high?: number | null
          pricing_band_low?: number | null
          pricing_band_recommended?: number | null
          pricing_confidence?: string | null
          property_address?: string
          property_type?: string
          purchase_date?: string | null
          purchase_price?: number | null
          risk_flags?: Json | null
          sale_to_list_ratio?: number | null
          seller_objections?: Json | null
          sold_listings?: number | null
          stats_date_range?: string | null
          stats_method?: string | null
          stats_pasted_text?: string | null
          stats_pdf_path?: string | null
          strategy_recommendation?: string | null
          subject_photos?: Json | null
          talking_points?: Json | null
          target_list_price?: number | null
          updated_at?: string
          user_id?: string
          valuation_scenarios?: Json | null
          version_number?: number
          weak_comp_alerts?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "cma_reports_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_reports_portal_account_id_fkey"
            columns: ["portal_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cma_reports_portal_account_id_fkey"
            columns: ["portal_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "cma_reports_portal_document_id_fkey"
            columns: ["portal_document_id"]
            isOneToOne: false
            referencedRelation: "portal_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      coaching_sessions: {
        Row: {
          agent_id: string
          created_at: string
          created_by: string | null
          generated_notes: string | null
          id: string
          org_id: string | null
          transcript_text: string
          week_of: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          created_by?: string | null
          generated_notes?: string | null
          id?: string
          org_id?: string | null
          transcript_text: string
          week_of: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          created_by?: string | null
          generated_notes?: string | null
          id?: string
          org_id?: string | null
          transcript_text?: string
          week_of?: string
        }
        Relationships: [
          {
            foreignKeyName: "coaching_sessions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coaching_sessions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          agent_split_percent: number | null
          amount: number
          brokerage_split_percent: number | null
          condition_deadline: string | null
          condition_notes: string | null
          created_at: string
          deal_id: string
          gross_commission: number | null
          id: string
          org_id: string | null
          other_deductions: number | null
          paid_at: string | null
          referral_amount: number | null
          status: string
          team_split_percent: number | null
          transaction_side: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_split_percent?: number | null
          amount: number
          brokerage_split_percent?: number | null
          condition_deadline?: string | null
          condition_notes?: string | null
          created_at?: string
          deal_id: string
          gross_commission?: number | null
          id?: string
          org_id?: string | null
          other_deductions?: number | null
          paid_at?: string | null
          referral_amount?: number | null
          status?: string
          team_split_percent?: number | null
          transaction_side?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_split_percent?: number | null
          amount?: number
          brokerage_split_percent?: number | null
          condition_deadline?: string | null
          condition_notes?: string | null
          created_at?: string
          deal_id?: string
          gross_commission?: number | null
          id?: string
          org_id?: string | null
          other_deductions?: number | null
          paid_at?: string | null
          referral_amount?: number | null
          status?: string
          team_split_percent?: number | null
          transaction_side?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commissions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_budget_expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string
          id: string
          is_recurring: boolean
          month: number
          notes: string | null
          org_id: string | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category: string
          created_at?: string
          created_by: string
          id?: string
          is_recurring?: boolean
          month: number
          notes?: string | null
          org_id?: string | null
          updated_at?: string
          year: number
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string
          id?: string
          is_recurring?: boolean
          month?: number
          notes?: string | null
          org_id?: string | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "company_budget_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_goals: {
        Row: {
          annual_deals_goal: number | null
          annual_gci_goal: number | null
          annual_revenue_goal: number | null
          annual_volume_goal: number | null
          conversion_rate: number | null
          created_at: string
          created_by: string
          funnel_assumptions: Json | null
          id: string
          monthly_goals: Json | null
          notes: string | null
          org_id: string | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          annual_deals_goal?: number | null
          annual_gci_goal?: number | null
          annual_revenue_goal?: number | null
          annual_volume_goal?: number | null
          conversion_rate?: number | null
          created_at?: string
          created_by: string
          funnel_assumptions?: Json | null
          id?: string
          monthly_goals?: Json | null
          notes?: string | null
          org_id?: string | null
          updated_at?: string
          year: number
        }
        Update: {
          annual_deals_goal?: number | null
          annual_gci_goal?: number | null
          annual_revenue_goal?: number | null
          annual_volume_goal?: number | null
          conversion_rate?: number | null
          created_at?: string
          created_by?: string
          funnel_assumptions?: Json | null
          id?: string
          monthly_goals?: Json | null
          notes?: string | null
          org_id?: string | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "company_goals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_plans: {
        Row: {
          allowed_user_ids: string[]
          created_at: string
          deals_per_agent: number
          debt_total: number
          gci_per_deal: number
          gci_per_deal_override: number | null
          id: string
          luxe_monthly_revenue: number
          luxe_revenue_override: number | null
          luxe_revenue_per_deal: number
          operating_costs: number
          org_id: string
          plan_year: number
          profit_tiers: NonNullable<Json>
          quarterly_checkpoints: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allowed_user_ids?: string[]
          created_at?: string
          deals_per_agent?: number
          debt_total?: number
          gci_per_deal?: number
          gci_per_deal_override?: number | null
          id?: string
          luxe_monthly_revenue?: number
          luxe_revenue_override?: number | null
          luxe_revenue_per_deal?: number
          operating_costs?: number
          org_id: string
          plan_year?: number
          profit_tiers?: NonNullable<Json>
          quarterly_checkpoints?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          allowed_user_ids?: string[]
          created_at?: string
          deals_per_agent?: number
          debt_total?: number
          gci_per_deal?: number
          gci_per_deal_override?: number | null
          id?: string
          luxe_monthly_revenue?: number
          luxe_revenue_override?: number | null
          luxe_revenue_per_deal?: number
          operating_costs?: number
          org_id?: string
          plan_year?: number
          profit_tiers?: NonNullable<Json>
          quarterly_checkpoints?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_plans_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_metadata: {
        Row: {
          attribution_note: string | null
          created_at: string
          deal_category: string | null
          double_end: boolean
          fub_deal_id: number
          id: string
          org_id: string | null
          personal_transaction: boolean
          producing_agent_2_id: string | null
          producing_agent_id: string | null
          producing_split_percent: number
          transaction_admin_id: string | null
          updated_at: string
          updated_by: string | null
          weight_override: number | null
        }
        ComputedFields: never
        Insert: {
          attribution_note?: string | null
          created_at?: string
          deal_category?: string | null
          double_end?: boolean
          fub_deal_id: number
          id?: string
          org_id?: string | null
          personal_transaction?: boolean
          producing_agent_2_id?: string | null
          producing_agent_id?: string | null
          producing_split_percent?: number
          transaction_admin_id?: string | null
          updated_at?: string
          updated_by?: string | null
          weight_override?: number | null
        }
        Update: {
          attribution_note?: string | null
          created_at?: string
          deal_category?: string | null
          double_end?: boolean
          fub_deal_id?: number
          id?: string
          org_id?: string | null
          personal_transaction?: boolean
          producing_agent_2_id?: string | null
          producing_agent_id?: string | null
          producing_split_percent?: number
          transaction_admin_id?: string | null
          updated_at?: string
          updated_by?: string | null
          weight_override?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "deal_metadata_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_metadata_producing_agent_2_id_fkey"
            columns: ["producing_agent_2_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_metadata_producing_agent_id_fkey"
            columns: ["producing_agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_metadata_transaction_admin_id_fkey"
            columns: ["transaction_admin_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_participants: {
        Row: {
          created_at: string
          deal_id: string
          id: string
          notes: string | null
          org_id: string | null
          role: string
          split_percentage: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deal_id: string
          id?: string
          notes?: string | null
          org_id?: string | null
          role?: string
          split_percentage?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deal_id?: string
          id?: string
          notes?: string | null
          org_id?: string | null
          role?: string
          split_percentage?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_participants_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_participants_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_source_categories: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          org_id: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          org_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          org_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_source_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_source_targets: {
        Row: {
          created_at: string
          created_by: string
          id: string
          org_id: string | null
          source_category: string
          target_percentage: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          org_id?: string | null
          source_category: string
          target_percentage?: number
          updated_at?: string
          year?: number
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          org_id?: string | null
          source_category?: string
          target_percentage?: number
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "deal_source_targets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_sources: {
        Row: {
          agent_id: string
          close_date: string | null
          created_at: string
          deal_address: string | null
          deal_type: string
          fub_deal_id: number | null
          gci: number | null
          id: string
          org_id: string | null
          source_category: string
          source_notes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          close_date?: string | null
          created_at?: string
          deal_address?: string | null
          deal_type?: string
          fub_deal_id?: number | null
          gci?: number | null
          id?: string
          org_id?: string | null
          source_category: string
          source_notes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          close_date?: string | null
          created_at?: string
          deal_address?: string | null
          deal_type?: string
          fub_deal_id?: number | null
          gci?: number | null
          id?: string
          org_id?: string | null
          source_category?: string
          source_notes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_sources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          client_name: string
          commission_rate: number | null
          company_split_percentage: number | null
          created_at: string
          deal_value: number | null
          expected_close_date: string | null
          id: string
          notes: string | null
          org_id: string | null
          property_address: string | null
          source: string | null
          stage: Database["public"]["Enums"]["deal_stage"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          commission_rate?: number | null
          company_split_percentage?: number | null
          created_at?: string
          deal_value?: number | null
          expected_close_date?: string | null
          id?: string
          notes?: string | null
          org_id?: string | null
          property_address?: string | null
          source?: string | null
          stage?: Database["public"]["Enums"]["deal_stage"]
          updated_at?: string
          user_id: string
        }
        Update: {
          client_name?: string
          commission_rate?: number | null
          company_split_percentage?: number | null
          created_at?: string
          deal_value?: number | null
          expected_close_date?: string | null
          id?: string
          notes?: string | null
          org_id?: string | null
          property_address?: string | null
          source?: string | null
          stage?: Database["public"]["Enums"]["deal_stage"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      fub_deal_events: {
        Row: {
          created_at: string
          deal_data: NonNullable<Json>
          event_type: string
          fub_deal_id: number
          id: string
          org_id: string | null
          received_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deal_data?: NonNullable<Json>
          event_type: string
          fub_deal_id: number
          id?: string
          org_id?: string | null
          received_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deal_data?: NonNullable<Json>
          event_type?: string
          fub_deal_id?: number
          id?: string
          org_id?: string | null
          received_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fub_deal_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fub_person_events: {
        Row: {
          created_at: string
          event_type: string
          fub_person_id: number
          id: string
          org_id: string | null
          person_data: NonNullable<Json>
          received_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          fub_person_id: number
          id?: string
          org_id?: string | null
          person_data?: NonNullable<Json>
          received_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_type?: string
          fub_person_id?: number
          id?: string
          org_id?: string | null
          person_data?: NonNullable<Json>
          received_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fub_person_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fub_sweep_lease: {
        Row: {
          id: string
          locked_until: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          locked_until?: string
          updated_at?: string
        }
        Update: {
          id?: string
          locked_until?: string
          updated_at?: string
        }
        Relationships: []
      }
      fub_webhook_events: {
        Row: {
          event_type: string
          id: string
          org_id: string | null
          payload: NonNullable<Json>
          received_at: string
          resource_ids: Json | null
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          event_type: string
          id?: string
          org_id?: string | null
          payload: NonNullable<Json>
          received_at?: string
          resource_ids?: Json | null
          signature_valid?: boolean
        }
        Update: {
          event_type?: string
          id?: string
          org_id?: string | null
          payload?: NonNullable<Json>
          received_at?: string
          resource_ids?: Json | null
          signature_valid?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "fub_webhook_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fub_weekly_sync_runs: {
        Row: {
          agents_synced: number
          agents_unmatched: number
          created_at: string
          error: string | null
          finished_at: string | null
          id: string
          org_id: string | null
          started_at: string
          status: string
          triggered_by: string | null
          updated_at: string
          week_end: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          agents_synced?: number
          agents_unmatched?: number
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          org_id?: string | null
          started_at?: string
          status?: string
          triggered_by?: string | null
          updated_at?: string
          week_end: string
          week_start: string
        }
        Update: {
          agents_synced?: number
          agents_unmatched?: number
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          org_id?: string | null
          started_at?: string
          status?: string
          triggered_by?: string | null
          updated_at?: string
          week_end?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "fub_weekly_sync_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      important_documents: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          org_id: string
          title: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id: string
          title: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id?: string
          title?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "important_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      instance_integrations: {
        Row: {
          key: string
          last4: string | null
          updated_at: string
          updated_by: string | null
          vault_secret_name: string
        }
        ComputedFields: never
        Insert: {
          key: string
          last4?: string | null
          updated_at?: string
          updated_by?: string | null
          vault_secret_name: string
        }
        Update: {
          key?: string
          last4?: string | null
          updated_at?: string
          updated_by?: string | null
          vault_secret_name?: string
        }
        Relationships: []
      }
      internal_job_secrets: {
        Row: {
          created_at: string
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          value: string
        }
        Update: {
          created_at?: string
          key?: string
          value?: string
        }
        Relationships: []
      }
      invitation_security_audit: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          expected_member_type: string
          id: string
          invitation_type: string
          org_id: string | null
          org_invite_id: string | null
          outcome: string
          portal_id: string | null
          previous_member_type: string | null
          previous_roles: Database["public"]["Enums"]["app_role"][]
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          expected_member_type: string
          id?: string
          invitation_type: string
          org_id?: string | null
          org_invite_id?: string | null
          outcome: string
          portal_id?: string | null
          previous_member_type?: string | null
          previous_roles?: Database["public"]["Enums"]["app_role"][]
          user_id?: string | null
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          expected_member_type?: string
          id?: string
          invitation_type?: string
          org_id?: string | null
          org_invite_id?: string | null
          outcome?: string
          portal_id?: string | null
          previous_member_type?: string | null
          previous_roles?: Database["public"]["Enums"]["app_role"][]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitation_security_audit_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_security_audit_org_invite_id_fkey"
            columns: ["org_invite_id"]
            isOneToOne: false
            referencedRelation: "org_invites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_security_audit_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_security_audit_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      launchpad_module_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          last_slide_number: number
          module_id: string
          org_id: string | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          last_slide_number?: number
          module_id: string
          org_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          last_slide_number?: number
          module_id?: string
          org_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "launchpad_module_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "launchpad_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launchpad_module_progress_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      launchpad_modules: {
        Row: {
          created_at: string
          day_range_end: number
          day_range_start: number
          has_knowledge_check: boolean
          has_practice_assignment: boolean
          id: string
          is_published: boolean
          kind: string
          module_number: number
          org_id: string | null
          sort_order: number
          subtitle: string | null
          title: string
          track: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_range_end: number
          day_range_start: number
          has_knowledge_check?: boolean
          has_practice_assignment?: boolean
          id?: string
          is_published?: boolean
          kind?: string
          module_number: number
          org_id?: string | null
          sort_order?: number
          subtitle?: string | null
          title: string
          track: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_range_end?: number
          day_range_start?: number
          has_knowledge_check?: boolean
          has_practice_assignment?: boolean
          id?: string
          is_published?: boolean
          kind?: string
          module_number?: number
          org_id?: string | null
          sort_order?: number
          subtitle?: string | null
          title?: string
          track?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "launchpad_modules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      launchpad_progress: {
        Row: {
          completed_at: string
          created_at: string
          id: string
          module_id: string
          org_id: string | null
          slide_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          created_at?: string
          id?: string
          module_id: string
          org_id?: string | null
          slide_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string
          created_at?: string
          id?: string
          module_id?: string
          org_id?: string | null
          slide_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "launchpad_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "launchpad_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launchpad_progress_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launchpad_progress_slide_id_fkey"
            columns: ["slide_id"]
            isOneToOne: false
            referencedRelation: "launchpad_slides"
            referencedColumns: ["id"]
          },
        ]
      }
      launchpad_slides: {
        Row: {
          body: string
          content: NonNullable<Json>
          created_at: string
          id: string
          module_id: string
          org_id: string | null
          slide_number: number
          slide_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          module_id: string
          org_id?: string | null
          slide_number: number
          slide_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          module_id?: string
          org_id?: string | null
          slide_number?: number
          slide_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "launchpad_slides_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "launchpad_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launchpad_slides_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_attribution_cache: {
        Row: {
          computed_at: string
          org_id: string
          plan_year: number
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          org_id: string
          plan_year?: number
          result?: NonNullable<Json>
        }
        Update: {
          computed_at?: string
          org_id?: string
          plan_year?: number
          result?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "lead_attribution_cache_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      level_unlocks: {
        Row: {
          agent_id: string
          id: string
          level: number
          note: string | null
          org_id: string
          unlocked_at: string
          unlocked_by: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          id?: string
          level: number
          note?: string | null
          org_id: string
          unlocked_at?: string
          unlocked_by?: string
        }
        Update: {
          agent_id?: string
          id?: string
          level?: number
          note?: string | null
          org_id?: string
          unlocked_at?: string
          unlocked_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "level_unlocks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      manual_production: {
        Row: {
          closed_deals: number
          created_at: string
          database_size: number
          gci_closed: number
          gci_pending: number
          id: string
          month: number
          notes: string | null
          org_id: string | null
          pending_deals: number
          pipeline_count: number
          total_volume: number
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          closed_deals?: number
          created_at?: string
          database_size?: number
          gci_closed?: number
          gci_pending?: number
          id?: string
          month?: number
          notes?: string | null
          org_id?: string | null
          pending_deals?: number
          pipeline_count?: number
          total_volume?: number
          updated_at?: string
          user_id: string
          year?: number
        }
        Update: {
          closed_deals?: number
          created_at?: string
          database_size?: number
          gci_closed?: number
          gci_pending?: number
          id?: string
          month?: number
          notes?: string | null
          org_id?: string | null
          pending_deals?: number
          pipeline_count?: number
          total_volume?: number
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "manual_production_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          client_name: string | null
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          message_id: string | null
          message_preview: string | null
          org_id: string | null
          portal_id: string
          title: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_name?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message_id?: string | null
          message_preview?: string | null
          org_id?: string | null
          portal_id: string
          title?: string | null
          type?: string
          user_id: string
        }
        Update: {
          client_name?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message_id?: string | null
          message_preview?: string | null
          org_id?: string | null
          portal_id?: string
          title?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "portal_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      onboarding_requests: {
        Row: {
          admin_notes: string | null
          business_name: string
          contact_name: string
          created_at: string
          desired_domain: string | null
          email: string
          extra_notes: string | null
          id: string
          legal_name: string | null
          logo_path: string | null
          org_id: string | null
          phone: string | null
          service_area: string | null
          slack_admin_email: string | null
          slack_admin_name: string | null
          status: string
          team_size: string | null
          updated_at: string
          uses_fub: boolean | null
          uses_stripe: boolean | null
          website: string | null
          welcome_email_sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          business_name: string
          contact_name: string
          created_at?: string
          desired_domain?: string | null
          email: string
          extra_notes?: string | null
          id?: string
          legal_name?: string | null
          logo_path?: string | null
          org_id?: string | null
          phone?: string | null
          service_area?: string | null
          slack_admin_email?: string | null
          slack_admin_name?: string | null
          status?: string
          team_size?: string | null
          updated_at?: string
          uses_fub?: boolean | null
          uses_stripe?: boolean | null
          website?: string | null
          welcome_email_sent_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          business_name?: string
          contact_name?: string
          created_at?: string
          desired_domain?: string | null
          email?: string
          extra_notes?: string | null
          id?: string
          legal_name?: string | null
          logo_path?: string | null
          org_id?: string | null
          phone?: string | null
          service_area?: string | null
          slack_admin_email?: string | null
          slack_admin_name?: string | null
          status?: string
          team_size?: string | null
          updated_at?: string
          uses_fub?: boolean | null
          uses_stripe?: boolean | null
          website?: string | null
          welcome_email_sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      open_house_attendees: {
        Row: {
          condition_feedback: string | null
          created_at: string
          fub_contact_id: string | null
          fub_linked: boolean
          full_name: string | null
          home_to_sell: boolean
          id: string
          initials: string
          interest_level: string | null
          notes: string | null
          open_house_id: string
          org_id: string | null
          pre_approved: boolean
          price_feedback: string | null
          source: string
          updated_at: string
          working_with_realtor: boolean
        }
        ComputedFields: never
        Insert: {
          condition_feedback?: string | null
          created_at?: string
          fub_contact_id?: string | null
          fub_linked?: boolean
          full_name?: string | null
          home_to_sell?: boolean
          id?: string
          initials: string
          interest_level?: string | null
          notes?: string | null
          open_house_id: string
          org_id?: string | null
          pre_approved?: boolean
          price_feedback?: string | null
          source?: string
          updated_at?: string
          working_with_realtor?: boolean
        }
        Update: {
          condition_feedback?: string | null
          created_at?: string
          fub_contact_id?: string | null
          fub_linked?: boolean
          full_name?: string | null
          home_to_sell?: boolean
          id?: string
          initials?: string
          interest_level?: string | null
          notes?: string | null
          open_house_id?: string
          org_id?: string | null
          pre_approved?: boolean
          price_feedback?: string | null
          source?: string
          updated_at?: string
          working_with_realtor?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "open_house_attendees_open_house_id_fkey"
            columns: ["open_house_id"]
            isOneToOne: false
            referencedRelation: "open_houses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "open_house_attendees_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      open_house_visitors: {
        Row: {
          agent_name: string | null
          attendance: string
          casl_consent: boolean | null
          casl_consent_at: string | null
          client_captured_at: string | null
          condition_feedback: string | null
          created_at: string
          custom_answers: NonNullable<Json>
          disclosure_accepted: boolean
          email: string | null
          featured_listings: NonNullable<Json>
          first_name: string
          follow_up_channel: string | null
          follow_up_sent_at: string | null
          fub_agent_tag: string | null
          fub_agent_tag_result: string | null
          fub_agent_tag_sent_at: string | null
          fub_attempts: number
          fub_contact_id: string | null
          fub_event_id: string | null
          fub_linked: boolean
          fub_next_attempt_at: string | null
          fub_note_due_at: string | null
          fub_note_updated_at: string | null
          fub_sent_at: string | null
          fub_stage: string | null
          fub_stage_due_at: string | null
          fub_stage_result: string | null
          fub_sync_error: string | null
          fub_tier: string | null
          fub_tier_sent_at: string | null
          has_home_to_sell: string | null
          id: string
          intent: string | null
          interest_level: string | null
          is_test: boolean
          last_name: string | null
          legacy_attendee_id: string | null
          lender_status: string | null
          logged_by: string | null
          notes: string | null
          open_house_id: string
          org_id: string | null
          phone: string | null
          price_feedback: string | null
          report_token: string | null
          signed_in_at: string
          source: string
          temperature: string | null
          test_reason: string | null
          timeline: string | null
          updated_at: string
          working_with_agent: boolean | null
        }
        ComputedFields: never
        Insert: {
          agent_name?: string | null
          attendance?: string
          casl_consent?: boolean | null
          casl_consent_at?: string | null
          client_captured_at?: string | null
          condition_feedback?: string | null
          created_at?: string
          custom_answers?: NonNullable<Json>
          disclosure_accepted?: boolean
          email?: string | null
          featured_listings?: NonNullable<Json>
          first_name: string
          follow_up_channel?: string | null
          follow_up_sent_at?: string | null
          fub_agent_tag?: string | null
          fub_agent_tag_result?: string | null
          fub_agent_tag_sent_at?: string | null
          fub_attempts?: number
          fub_contact_id?: string | null
          fub_event_id?: string | null
          fub_linked?: boolean
          fub_next_attempt_at?: string | null
          fub_note_due_at?: string | null
          fub_note_updated_at?: string | null
          fub_sent_at?: string | null
          fub_stage?: string | null
          fub_stage_due_at?: string | null
          fub_stage_result?: string | null
          fub_sync_error?: string | null
          fub_tier?: string | null
          fub_tier_sent_at?: string | null
          has_home_to_sell?: string | null
          id?: string
          intent?: string | null
          interest_level?: string | null
          is_test?: boolean
          last_name?: string | null
          legacy_attendee_id?: string | null
          lender_status?: string | null
          logged_by?: string | null
          notes?: string | null
          open_house_id: string
          org_id?: string | null
          phone?: string | null
          price_feedback?: string | null
          report_token?: string | null
          signed_in_at?: string
          source?: string
          temperature?: string | null
          test_reason?: string | null
          timeline?: string | null
          updated_at?: string
          working_with_agent?: boolean | null
        }
        Update: {
          agent_name?: string | null
          attendance?: string
          casl_consent?: boolean | null
          casl_consent_at?: string | null
          client_captured_at?: string | null
          condition_feedback?: string | null
          created_at?: string
          custom_answers?: NonNullable<Json>
          disclosure_accepted?: boolean
          email?: string | null
          featured_listings?: NonNullable<Json>
          first_name?: string
          follow_up_channel?: string | null
          follow_up_sent_at?: string | null
          fub_agent_tag?: string | null
          fub_agent_tag_result?: string | null
          fub_agent_tag_sent_at?: string | null
          fub_attempts?: number
          fub_contact_id?: string | null
          fub_event_id?: string | null
          fub_linked?: boolean
          fub_next_attempt_at?: string | null
          fub_note_due_at?: string | null
          fub_note_updated_at?: string | null
          fub_sent_at?: string | null
          fub_stage?: string | null
          fub_stage_due_at?: string | null
          fub_stage_result?: string | null
          fub_sync_error?: string | null
          fub_tier?: string | null
          fub_tier_sent_at?: string | null
          has_home_to_sell?: string | null
          id?: string
          intent?: string | null
          interest_level?: string | null
          is_test?: boolean
          last_name?: string | null
          legacy_attendee_id?: string | null
          lender_status?: string | null
          logged_by?: string | null
          notes?: string | null
          open_house_id?: string
          org_id?: string | null
          phone?: string | null
          price_feedback?: string | null
          report_token?: string | null
          signed_in_at?: string
          source?: string
          temperature?: string | null
          test_reason?: string | null
          timeline?: string | null
          updated_at?: string
          working_with_agent?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "open_house_visitors_open_house_id_fkey"
            columns: ["open_house_id"]
            isOneToOne: false
            referencedRelation: "open_houses"
            referencedColumns: ["id"]
          },
        ]
      }
      open_houses: {
        Row: {
          city: string | null
          client_email: string | null
          client_name: string | null
          cover_photo_url: string | null
          created_at: string
          created_by: string | null
          custom_question_1: string | null
          custom_question_2: string | null
          custom_question_3: string | null
          disclosure_text: string | null
          ends_at: string | null
          feature_sheet_url: string | null
          hosting_agent_id: string | null
          id: string
          is_active: boolean
          list_price: number | null
          listing_agent_email: string | null
          listing_agent_id: string | null
          listing_agent_name: string | null
          listing_report_sent_at: string | null
          listing_report_sent_by: string | null
          listing_report_sent_to: string | null
          mls_number: string | null
          open_house_date: string
          org_id: string | null
          portal_account_id: string | null
          portal_document_id: string | null
          portal_sent_at: string | null
          prep_doors_knocked: number | null
          prep_kiosk_loaded: boolean
          prep_qr_printed: boolean
          prep_signs_out: boolean
          prep_tablet_charged: boolean
          property_address: string
          require_phone: boolean
          seller_notes: string | null
          slug: string | null
          starts_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          client_email?: string | null
          client_name?: string | null
          cover_photo_url?: string | null
          created_at?: string
          created_by?: string | null
          custom_question_1?: string | null
          custom_question_2?: string | null
          custom_question_3?: string | null
          disclosure_text?: string | null
          ends_at?: string | null
          feature_sheet_url?: string | null
          hosting_agent_id?: string | null
          id?: string
          is_active?: boolean
          list_price?: number | null
          listing_agent_email?: string | null
          listing_agent_id?: string | null
          listing_agent_name?: string | null
          listing_report_sent_at?: string | null
          listing_report_sent_by?: string | null
          listing_report_sent_to?: string | null
          mls_number?: string | null
          open_house_date: string
          org_id?: string | null
          portal_account_id?: string | null
          portal_document_id?: string | null
          portal_sent_at?: string | null
          prep_doors_knocked?: number | null
          prep_kiosk_loaded?: boolean
          prep_qr_printed?: boolean
          prep_signs_out?: boolean
          prep_tablet_charged?: boolean
          property_address: string
          require_phone?: boolean
          seller_notes?: string | null
          slug?: string | null
          starts_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          client_email?: string | null
          client_name?: string | null
          cover_photo_url?: string | null
          created_at?: string
          created_by?: string | null
          custom_question_1?: string | null
          custom_question_2?: string | null
          custom_question_3?: string | null
          disclosure_text?: string | null
          ends_at?: string | null
          feature_sheet_url?: string | null
          hosting_agent_id?: string | null
          id?: string
          is_active?: boolean
          list_price?: number | null
          listing_agent_email?: string | null
          listing_agent_id?: string | null
          listing_agent_name?: string | null
          listing_report_sent_at?: string | null
          listing_report_sent_by?: string | null
          listing_report_sent_to?: string | null
          mls_number?: string | null
          open_house_date?: string
          org_id?: string | null
          portal_account_id?: string | null
          portal_document_id?: string | null
          portal_sent_at?: string | null
          prep_doors_knocked?: number | null
          prep_kiosk_loaded?: boolean
          prep_qr_printed?: boolean
          prep_signs_out?: boolean
          prep_tablet_charged?: boolean
          property_address?: string
          require_phone?: boolean
          seller_notes?: string | null
          slug?: string | null
          starts_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "open_houses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "open_houses_portal_account_id_fkey"
            columns: ["portal_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "open_houses_portal_account_id_fkey"
            columns: ["portal_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "open_houses_portal_document_id_fkey"
            columns: ["portal_document_id"]
            isOneToOne: false
            referencedRelation: "portal_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      org_integrations: {
        Row: {
          created_at: string
          id: string
          key: string
          last4: string | null
          org_id: string
          updated_at: string
          updated_by: string | null
          vault_secret_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          last4?: string | null
          org_id: string
          updated_at?: string
          updated_by?: string | null
          vault_secret_name: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          last4?: string | null
          org_id?: string
          updated_at?: string
          updated_by?: string | null
          vault_secret_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_integrations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_invites: {
        Row: {
          created_at: string
          email: string
          expires_at: string | null
          full_name: string | null
          id: string
          invited_by: string | null
          org_id: string
          revoked_at: string | null
          role: Database["public"]["Enums"]["app_role"]
          token: string | null
          updated_at: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string | null
          full_name?: string | null
          id?: string
          invited_by?: string | null
          org_id: string
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          token?: string | null
          updated_at?: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string | null
          full_name?: string | null
          id?: string
          invited_by?: string | null
          org_id?: string
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          token?: string | null
          updated_at?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_invites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_preview_sessions: {
        Row: {
          actor_id: string
          created_at: string
          ended_at: string | null
          expires_at: string
          id: string
          org_id: string
          started_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          created_at?: string
          ended_at?: string | null
          expires_at?: string
          id?: string
          org_id: string
          started_at?: string
          updated_at?: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          ended_at?: string | null
          expires_at?: string
          id?: string
          org_id?: string
          started_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_preview_sessions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_resources: {
        Row: {
          category: string
          created_at: string
          description: string | null
          href: string
          icon: string
          id: string
          org_id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          href: string
          icon?: string
          id?: string
          org_id: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          href?: string
          icon?: string
          id?: string
          org_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_resources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          app_name: string | null
          branding_logo_url: string | null
          branding_mark_url: string | null
          branding_primary_color: string | null
          branding_text_color: string | null
          brokerage_legal_name: string | null
          brokerage_name: string | null
          created_at: string
          id: string
          is_original_org: boolean
          name: string
          seat_limit: number | null
          short_name: string | null
          slug: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_status: string | null
          support_email: string | null
          tier: string
          website_domain: string | null
        }
        ComputedFields: never
        Insert: {
          app_name?: string | null
          branding_logo_url?: string | null
          branding_mark_url?: string | null
          branding_primary_color?: string | null
          branding_text_color?: string | null
          brokerage_legal_name?: string | null
          brokerage_name?: string | null
          created_at?: string
          id?: string
          is_original_org?: boolean
          name: string
          seat_limit?: number | null
          short_name?: string | null
          slug: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string | null
          support_email?: string | null
          tier?: string
          website_domain?: string | null
        }
        Update: {
          app_name?: string | null
          branding_logo_url?: string | null
          branding_mark_url?: string | null
          branding_primary_color?: string | null
          branding_text_color?: string | null
          brokerage_legal_name?: string | null
          brokerage_name?: string | null
          created_at?: string
          id?: string
          is_original_org?: boolean
          name?: string
          seat_limit?: number | null
          short_name?: string | null
          slug?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string | null
          support_email?: string | null
          tier?: string
          website_domain?: string | null
        }
        Relationships: []
      }
      owner_coaching_notes: {
        Row: {
          created_at: string
          draft: NonNullable<Json>
          facts: NonNullable<Json>
          generated_at: string | null
          generated_by: string | null
          id: string
          model: string | null
          org_id: string
          owner_notes: NonNullable<Json>
          owner_notes_updated_at: string | null
          plan_year: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draft?: NonNullable<Json>
          facts?: NonNullable<Json>
          generated_at?: string | null
          generated_by?: string | null
          id?: string
          model?: string | null
          org_id: string
          owner_notes?: NonNullable<Json>
          owner_notes_updated_at?: string | null
          plan_year?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          draft?: NonNullable<Json>
          facts?: NonNullable<Json>
          generated_at?: string | null
          generated_by?: string | null
          id?: string
          model?: string | null
          org_id?: string
          owner_notes?: NonNullable<Json>
          owner_notes_updated_at?: string | null
          plan_year?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "owner_coaching_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_client_audit: {
        Row: {
          changed_by: string
          client_id: string
          created_at: string
          field: string
          id: string
          new_value: string | null
          old_value: string | null
          org_id: string | null
          owner_user_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by: string
          client_id: string
          created_at?: string
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id?: string | null
          owner_user_id: string
        }
        Update: {
          changed_by?: string
          client_id?: string
          created_at?: string
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id?: string | null
          owner_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_client_audit_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "pipeline_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_client_audit_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_clients: {
        Row: {
          client_name: string
          client_type: string
          created_at: string
          deal_category: string
          email: string | null
          expected_pending_date: string | null
          fub_deal_close_date: string | null
          fub_deal_id: number | null
          fub_deal_linked_by: string | null
          fub_deal_name: string | null
          fub_deal_pipeline: string | null
          fub_deal_price: number | null
          fub_deal_stage: string | null
          fub_deal_synced_at: string | null
          fub_person_id: number | null
          id: string
          notes: string | null
          org_id: string | null
          phone: string | null
          portal_id: string | null
          projected_gci: number | null
          projected_sale_amount: number | null
          property_address: string | null
          property_interest: string | null
          source: string | null
          stage: number
          status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          client_type?: string
          created_at?: string
          deal_category?: string
          email?: string | null
          expected_pending_date?: string | null
          fub_deal_close_date?: string | null
          fub_deal_id?: number | null
          fub_deal_linked_by?: string | null
          fub_deal_name?: string | null
          fub_deal_pipeline?: string | null
          fub_deal_price?: number | null
          fub_deal_stage?: string | null
          fub_deal_synced_at?: string | null
          fub_person_id?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          portal_id?: string | null
          projected_gci?: number | null
          projected_sale_amount?: number | null
          property_address?: string | null
          property_interest?: string | null
          source?: string | null
          stage?: number
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_name?: string
          client_type?: string
          created_at?: string
          deal_category?: string
          email?: string | null
          expected_pending_date?: string | null
          fub_deal_close_date?: string | null
          fub_deal_id?: number | null
          fub_deal_linked_by?: string | null
          fub_deal_name?: string | null
          fub_deal_pipeline?: string | null
          fub_deal_price?: number | null
          fub_deal_stage?: string | null
          fub_deal_synced_at?: string | null
          fub_person_id?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          portal_id?: string | null
          projected_gci?: number | null
          projected_sale_amount?: number | null
          property_address?: string | null
          property_interest?: string | null
          source?: string | null
          stage?: number
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_clients_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_clients_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_clients_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      pipeline_gap_settings: {
        Row: {
          created_at: string
          fallout_rate: number
          id: string
          org_id: string | null
          quarter: number
          quarterly_goal: number
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fallout_rate?: number
          id?: string
          org_id?: string | null
          quarter: number
          quarterly_goal?: number
          updated_at?: string
          user_id: string
          year: number
        }
        Update: {
          created_at?: string
          fallout_rate?: number
          id?: string
          org_id?: string | null
          quarter?: number
          quarterly_goal?: number
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_gap_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_assumptions: {
        Row: {
          appt_to_contract_rate: number
          avg_commission: number
          avg_sale_price: number
          cma_to_listing_rate: number
          contact_to_appt_rate: number
          created_at: string
          dials_to_appt_rate: number
          gci_target: number
          id: string
          org_id: string | null
          quarter: number
          split_percent: number
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          appt_to_contract_rate?: number
          avg_commission?: number
          avg_sale_price?: number
          cma_to_listing_rate?: number
          contact_to_appt_rate?: number
          created_at?: string
          dials_to_appt_rate?: number
          gci_target?: number
          id?: string
          org_id?: string | null
          quarter?: number
          split_percent?: number
          updated_at?: string
          user_id: string
          year?: number
        }
        Update: {
          appt_to_contract_rate?: number
          avg_commission?: number
          avg_sale_price?: number
          cma_to_listing_rate?: number
          contact_to_appt_rate?: number
          created_at?: string
          dials_to_appt_rate?: number
          gci_target?: number
          id?: string
          org_id?: string | null
          quarter?: number
          split_percent?: number
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "planning_assumptions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_circles: {
        Row: {
          agent_id: string
          circles: NonNullable<Json>
          created_at: string
          id: string
          org_id: string | null
          plan_year: number
          status: string
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string
          circles?: NonNullable<Json>
          created_at?: string
          id?: string
          org_id?: string | null
          plan_year?: number
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          agent_id?: string
          circles?: NonNullable<Json>
          created_at?: string
          id?: string
          org_id?: string | null
          plan_year?: number
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      planning_goals: {
        Row: {
          agent_id: string
          agent_split_pct: number | null
          appointments_needed: number | null
          approved_at: string | null
          approved_by: string | null
          appt_to_close_rate: number | null
          avg_sale_price: number | null
          commission_rate: number | null
          created_at: string
          deals_needed: number | null
          gci_goal: number | null
          gci_per_deal: number | null
          goal_input_type: string
          id: string
          lead_to_appt_rate: number | null
          leads_needed: number | null
          net_income_goal: number | null
          net_per_deal: number | null
          org_id: string | null
          plan_year: number
          rate_source: string | null
          status: string
          submitted_at: string | null
          updated_at: string
          volume_needed: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          agent_split_pct?: number | null
          appointments_needed?: number | null
          approved_at?: string | null
          approved_by?: string | null
          appt_to_close_rate?: number | null
          avg_sale_price?: number | null
          commission_rate?: number | null
          created_at?: string
          deals_needed?: number | null
          gci_goal?: number | null
          gci_per_deal?: number | null
          goal_input_type?: string
          id?: string
          lead_to_appt_rate?: number | null
          leads_needed?: number | null
          net_income_goal?: number | null
          net_per_deal?: number | null
          org_id?: string | null
          plan_year?: number
          rate_source?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          volume_needed?: number | null
        }
        Update: {
          agent_id?: string
          agent_split_pct?: number | null
          appointments_needed?: number | null
          approved_at?: string | null
          approved_by?: string | null
          appt_to_close_rate?: number | null
          avg_sale_price?: number | null
          commission_rate?: number | null
          created_at?: string
          deals_needed?: number | null
          gci_goal?: number | null
          gci_per_deal?: number | null
          goal_input_type?: string
          id?: string
          lead_to_appt_rate?: number | null
          leads_needed?: number | null
          net_income_goal?: number | null
          net_per_deal?: number | null
          org_id?: string | null
          plan_year?: number
          rate_source?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          volume_needed?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_goals_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_goals_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_goals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_prework: {
        Row: {
          action_plan: NonNullable<Json>
          agent_id: string
          challenges_2026: string | null
          created_at: string
          exercises: NonNullable<Json>
          id: string
          lead_source_focus: NonNullable<Json>
          org_id: string | null
          personal_goal: string | null
          plan_year: number
          quarterly_milestones: NonNullable<Json>
          recap_challenges: string | null
          recap_commitments: string | null
          recap_lead_sources: string | null
          recap_wins: string | null
          skills_focus: string | null
          status: string
          stop_start_continue: string | null
          submitted_at: string | null
          support_needed: string | null
          team_change_suggestion: string | null
          top_lead_sources: string | null
          updated_at: string
          weekly_appointments: number | null
          weekly_conversations: number | null
          weekly_leads: number | null
          wins_2026: string | null
        }
        ComputedFields: never
        Insert: {
          action_plan?: NonNullable<Json>
          agent_id: string
          challenges_2026?: string | null
          created_at?: string
          exercises?: NonNullable<Json>
          id?: string
          lead_source_focus?: NonNullable<Json>
          org_id?: string | null
          personal_goal?: string | null
          plan_year?: number
          quarterly_milestones?: NonNullable<Json>
          recap_challenges?: string | null
          recap_commitments?: string | null
          recap_lead_sources?: string | null
          recap_wins?: string | null
          skills_focus?: string | null
          status?: string
          stop_start_continue?: string | null
          submitted_at?: string | null
          support_needed?: string | null
          team_change_suggestion?: string | null
          top_lead_sources?: string | null
          updated_at?: string
          weekly_appointments?: number | null
          weekly_conversations?: number | null
          weekly_leads?: number | null
          wins_2026?: string | null
        }
        Update: {
          action_plan?: NonNullable<Json>
          agent_id?: string
          challenges_2026?: string | null
          created_at?: string
          exercises?: NonNullable<Json>
          id?: string
          lead_source_focus?: NonNullable<Json>
          org_id?: string | null
          personal_goal?: string | null
          plan_year?: number
          quarterly_milestones?: NonNullable<Json>
          recap_challenges?: string | null
          recap_commitments?: string | null
          recap_lead_sources?: string | null
          recap_wins?: string | null
          skills_focus?: string | null
          status?: string
          stop_start_continue?: string | null
          submitted_at?: string | null
          support_needed?: string | null
          team_change_suggestion?: string | null
          top_lead_sources?: string | null
          updated_at?: string
          weekly_appointments?: number | null
          weekly_conversations?: number | null
          weekly_leads?: number | null
          wins_2026?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_prework_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_prework_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_recaps: {
        Row: {
          agent_id: string
          challenges: string | null
          commitments: string | null
          created_at: string
          generated_at: string
          generated_by: string | null
          id: string
          lead_sources: string | null
          model: string | null
          org_id: string | null
          plan_year: number
          source_counts: NonNullable<Json>
          updated_at: string
          wins: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          challenges?: string | null
          commitments?: string | null
          created_at?: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          lead_sources?: string | null
          model?: string | null
          org_id?: string | null
          plan_year?: number
          source_counts?: NonNullable<Json>
          updated_at?: string
          wins?: string | null
        }
        Update: {
          agent_id?: string
          challenges?: string | null
          commitments?: string | null
          created_at?: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          lead_sources?: string | null
          model?: string | null
          org_id?: string | null
          plan_year?: number
          source_counts?: NonNullable<Json>
          updated_at?: string
          wins?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_recaps_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_reflections: {
        Row: {
          avoided_activity: string | null
          best_lead_source: string | null
          created_at: string
          id: string
          negative_habits: string | null
          org_id: string | null
          quarter: number
          single_improvement: string | null
          updated_at: string
          user_id: string
          what_didnt_work: string | null
          what_worked: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          avoided_activity?: string | null
          best_lead_source?: string | null
          created_at?: string
          id?: string
          negative_habits?: string | null
          org_id?: string | null
          quarter: number
          single_improvement?: string | null
          updated_at?: string
          user_id: string
          what_didnt_work?: string | null
          what_worked?: string | null
          year?: number
        }
        Update: {
          avoided_activity?: string | null
          best_lead_source?: string | null
          created_at?: string
          id?: string
          negative_habits?: string | null
          org_id?: string | null
          quarter?: number
          single_improvement?: string | null
          updated_at?: string
          user_id?: string
          what_didnt_work?: string | null
          what_worked?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "planning_reflections_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_session_capture: {
        Row: {
          created_at: string
          id: string
          lead_sources: NonNullable<Json>
          marketing_calendar: NonNullable<Json>
          org_id: string
          plan_year: number
          q1_priorities: NonNullable<Json>
          response_time_minutes: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lead_sources?: NonNullable<Json>
          marketing_calendar?: NonNullable<Json>
          org_id: string
          plan_year?: number
          q1_priorities?: NonNullable<Json>
          response_time_minutes?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lead_sources?: NonNullable<Json>
          marketing_calendar?: NonNullable<Json>
          org_id?: string
          plan_year?: number
          q1_priorities?: NonNullable<Json>
          response_time_minutes?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_session_capture_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_settings: {
        Row: {
          agent_split_pct: number
          appt_to_close_rate: number
          avg_sale_price: number
          commission_rate: number
          created_at: string
          defaults_source: string | null
          final_lock_at: string | null
          id: string
          lead_to_appt_rate: number
          lease_full_unit_gci: number
          lease_weight: number
          org_id: string
          plan_year: number
          planning_session_date: string
          selling_agent_ids: string[]
          submission_deadline: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_split_pct?: number
          appt_to_close_rate?: number
          avg_sale_price?: number
          commission_rate?: number
          created_at?: string
          defaults_source?: string | null
          final_lock_at?: string | null
          id?: string
          lead_to_appt_rate?: number
          lease_full_unit_gci?: number
          lease_weight?: number
          org_id?: string
          plan_year?: number
          planning_session_date?: string
          selling_agent_ids?: string[]
          submission_deadline?: string
          updated_at?: string
        }
        Update: {
          agent_split_pct?: number
          appt_to_close_rate?: number
          avg_sale_price?: number
          commission_rate?: number
          created_at?: string
          defaults_source?: string | null
          final_lock_at?: string | null
          id?: string
          lead_to_appt_rate?: number
          lease_full_unit_gci?: number
          lease_weight?: number
          org_id?: string
          plan_year?: number
          planning_session_date?: string
          selling_agent_ids?: string[]
          submission_deadline?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_access_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          outcome: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          outcome?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          outcome?: string | null
        }
        Relationships: []
      }
      portal_condition_notes: {
        Row: {
          body: string
          condition_id: string
          created_at: string
          created_by: string | null
          id: string
          is_internal: boolean
          org_id: string | null
          portal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          condition_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_internal?: boolean
          org_id?: string | null
          portal_id: string
          updated_at?: string
        }
        Update: {
          body?: string
          condition_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_internal?: boolean
          org_id?: string | null
          portal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_condition_notes_condition_id_fkey"
            columns: ["condition_id"]
            isOneToOne: true
            referencedRelation: "portal_transaction_conditions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_condition_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_condition_notes_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_condition_notes_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      portal_contacts: {
        Row: {
          company: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          is_internal: boolean
          name: string
          notes: string | null
          org_id: string | null
          phone: string | null
          portal_id: string
          property_id: string | null
          role: string | null
          show_on_dashboard: boolean
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          is_internal?: boolean
          name: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          portal_id: string
          property_id?: string | null
          role?: string | null
          show_on_dashboard?: boolean
          updated_at?: string
          website?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          is_internal?: boolean
          name?: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          portal_id?: string
          property_id?: string | null
          role?: string | null
          show_on_dashboard?: boolean
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_contacts_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_contacts_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_contacts_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_documents: {
        Row: {
          category: string | null
          created_at: string
          display_name: string | null
          doc_kind: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          fub_attachment_id: number | null
          fub_push_error: string | null
          fub_pushed_at: string | null
          id: string
          is_current_version: boolean
          is_internal: boolean
          org_id: string | null
          portal_id: string
          property_id: string | null
          source: string
          superseded_at: string | null
          uploaded_by: string | null
          version_group_id: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          display_name?: string | null
          doc_kind?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          fub_attachment_id?: number | null
          fub_push_error?: string | null
          fub_pushed_at?: string | null
          id?: string
          is_current_version?: boolean
          is_internal?: boolean
          org_id?: string | null
          portal_id: string
          property_id?: string | null
          source?: string
          superseded_at?: string | null
          uploaded_by?: string | null
          version_group_id?: string | null
          version_number?: number
        }
        Update: {
          category?: string | null
          created_at?: string
          display_name?: string | null
          doc_kind?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          fub_attachment_id?: number | null
          fub_push_error?: string | null
          fub_pushed_at?: string | null
          id?: string
          is_current_version?: boolean
          is_internal?: boolean
          org_id?: string | null
          portal_id?: string
          property_id?: string | null
          source?: string
          superseded_at?: string | null
          uploaded_by?: string | null
          version_group_id?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "portal_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_documents_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_documents_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_documents_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_fub_deals: {
        Row: {
          created_at: string
          deal_name: string | null
          dismissed_stage: string | null
          fub_deal_id: number
          id: string
          last_seen_stage: string | null
          linked_property_id: string | null
          org_id: string | null
          pipeline_name: string | null
          portal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deal_name?: string | null
          dismissed_stage?: string | null
          fub_deal_id: number
          id?: string
          last_seen_stage?: string | null
          linked_property_id?: string | null
          org_id?: string | null
          pipeline_name?: string | null
          portal_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deal_name?: string | null
          dismissed_stage?: string | null
          fub_deal_id?: number
          id?: string
          last_seen_stage?: string | null
          linked_property_id?: string | null
          org_id?: string | null
          pipeline_name?: string | null
          portal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_fub_deals_linked_property_id_fkey"
            columns: ["linked_property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_fub_deals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_fub_deals_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_fub_deals_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      portal_key_dates: {
        Row: {
          created_at: string
          created_by: string | null
          custom_label: string | null
          event_date: string
          event_time: string | null
          id: string
          is_internal: boolean
          kind: string
          notes: string | null
          org_id: string | null
          portal_id: string
          property_id: string | null
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          custom_label?: string | null
          event_date: string
          event_time?: string | null
          id?: string
          is_internal?: boolean
          kind?: string
          notes?: string | null
          org_id?: string | null
          portal_id: string
          property_id?: string | null
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          custom_label?: string | null
          event_date?: string
          event_time?: string | null
          id?: string
          is_internal?: boolean
          kind?: string
          notes?: string | null
          org_id?: string | null
          portal_id?: string
          property_id?: string | null
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_key_dates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_key_dates_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_key_dates_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_key_dates_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_key_dates_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "portal_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_messages: {
        Row: {
          attachment_document_id: string | null
          client_seen_at: string | null
          created_at: string
          id: string
          is_internal: boolean
          message_body: string
          org_id: string | null
          portal_id: string
          property_id: string | null
          published_by: string | null
          sender_name: string | null
          sender_type: Database["public"]["Enums"]["portal_message_sender"]
          sender_user_id: string | null
          slack_ts: string | null
          source_slack_channel_id: string | null
          source_slack_ts: string | null
        }
        ComputedFields: never
        Insert: {
          attachment_document_id?: string | null
          client_seen_at?: string | null
          created_at?: string
          id?: string
          is_internal?: boolean
          message_body: string
          org_id?: string | null
          portal_id: string
          property_id?: string | null
          published_by?: string | null
          sender_name?: string | null
          sender_type: Database["public"]["Enums"]["portal_message_sender"]
          sender_user_id?: string | null
          slack_ts?: string | null
          source_slack_channel_id?: string | null
          source_slack_ts?: string | null
        }
        Update: {
          attachment_document_id?: string | null
          client_seen_at?: string | null
          created_at?: string
          id?: string
          is_internal?: boolean
          message_body?: string
          org_id?: string | null
          portal_id?: string
          property_id?: string | null
          published_by?: string | null
          sender_name?: string | null
          sender_type?: Database["public"]["Enums"]["portal_message_sender"]
          sender_user_id?: string | null
          slack_ts?: string | null
          source_slack_channel_id?: string | null
          source_slack_ts?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_messages_attachment_document_id_fkey"
            columns: ["attachment_document_id"]
            isOneToOne: false
            referencedRelation: "portal_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_messages_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_messages_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_messages_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_photos: {
        Row: {
          caption: string | null
          category: Database["public"]["Enums"]["portal_photo_category"]
          created_at: string
          file_path: string
          id: string
          org_id: string | null
          portal_id: string
          property_id: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          category?: Database["public"]["Enums"]["portal_photo_category"]
          created_at?: string
          file_path: string
          id?: string
          org_id?: string | null
          portal_id: string
          property_id?: string | null
          uploaded_by?: string | null
        }
        Update: {
          caption?: string | null
          category?: Database["public"]["Enums"]["portal_photo_category"]
          created_at?: string
          file_path?: string
          id?: string
          org_id?: string | null
          portal_id?: string
          property_id?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_photos_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_photos_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_photos_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_photos_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_properties: {
        Row: {
          address: string | null
          cover_photo_path: string | null
          cover_photo_url: string | null
          created_at: string
          created_by: string | null
          display_order: number
          id: string
          mls_number: string | null
          notes: string | null
          org_id: string | null
          portal_id: string
          property_type: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          cover_photo_path?: string | null
          cover_photo_url?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          mls_number?: string | null
          notes?: string | null
          org_id?: string | null
          portal_id: string
          property_type?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          cover_photo_path?: string | null
          cover_photo_url?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          mls_number?: string | null
          notes?: string | null
          org_id?: string | null
          portal_id?: string
          property_type?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_properties_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_properties_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_properties_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
        ]
      }
      portal_timeline_notes: {
        Row: {
          client_account_id: string
          created_at: string
          id: string
          is_internal: boolean
          note: string
          org_id: string | null
          property_id: string | null
          published_by: string | null
          source_slack_channel_id: string | null
          source_slack_ts: string | null
          stage: string
          transaction_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_account_id: string
          created_at?: string
          id?: string
          is_internal?: boolean
          note: string
          org_id?: string | null
          property_id?: string | null
          published_by?: string | null
          source_slack_channel_id?: string | null
          source_slack_ts?: string | null
          stage: string
          transaction_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_account_id?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          note?: string
          org_id?: string | null
          property_id?: string | null
          published_by?: string | null
          source_slack_channel_id?: string | null
          source_slack_ts?: string | null
          stage?: string
          transaction_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_timeline_notes_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_timeline_notes_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_timeline_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_timeline_notes_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_timeline_notes_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "client_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_transaction_conditions: {
        Row: {
          condition_type: string
          created_at: string
          created_by: string | null
          custom_label: string | null
          display_order: number
          due_date: string | null
          id: string
          org_id: string | null
          portal_id: string
          resolved_date: string | null
          responsible_party: string
          status: string
          transaction_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          condition_type?: string
          created_at?: string
          created_by?: string | null
          custom_label?: string | null
          display_order?: number
          due_date?: string | null
          id?: string
          org_id?: string | null
          portal_id: string
          resolved_date?: string | null
          responsible_party?: string
          status?: string
          transaction_id: string
          updated_at?: string
        }
        Update: {
          condition_type?: string
          created_at?: string
          created_by?: string | null
          custom_label?: string | null
          display_order?: number
          due_date?: string | null
          id?: string
          org_id?: string | null
          portal_id?: string
          resolved_date?: string | null
          responsible_party?: string
          status?: string
          transaction_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_transaction_conditions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_transaction_conditions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_transaction_conditions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_transaction_conditions_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "portal_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_transactions: {
        Row: {
          closing_date: string | null
          conditions_date: string | null
          created_at: string
          created_by: string | null
          deal_id: string | null
          deposit_due_date: string | null
          firm_date: string | null
          fub_deal_id: number | null
          id: string
          notes: string | null
          offer_date: string | null
          org_id: string | null
          portal_id: string
          price: number | null
          property_id: string | null
          requisition_date: string | null
          side: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closing_date?: string | null
          conditions_date?: string | null
          created_at?: string
          created_by?: string | null
          deal_id?: string | null
          deposit_due_date?: string | null
          firm_date?: string | null
          fub_deal_id?: number | null
          id?: string
          notes?: string | null
          offer_date?: string | null
          org_id?: string | null
          portal_id: string
          price?: number | null
          property_id?: string | null
          requisition_date?: string | null
          side: string
          status?: string
          updated_at?: string
        }
        Update: {
          closing_date?: string | null
          conditions_date?: string | null
          created_at?: string
          created_by?: string | null
          deal_id?: string | null
          deposit_due_date?: string | null
          firm_date?: string | null
          fub_deal_id?: number | null
          id?: string
          notes?: string | null
          offer_date?: string | null
          org_id?: string | null
          portal_id?: string
          price?: number | null
          property_id?: string | null
          requisition_date?: string | null
          side?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_transactions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_transactions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portal_sides"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_transactions_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "portal_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_goals: {
        Row: {
          agent_id: string
          created_at: string
          created_by: string | null
          due_date: string
          goal_type: string
          id: string
          org_id: string
          start_date: string
          status: string
          target: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          created_by?: string | null
          due_date: string
          goal_type: string
          id?: string
          org_id?: string
          start_date?: string
          status?: string
          target: number
          updated_at?: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          created_by?: string | null
          due_date?: string
          goal_type?: string
          id?: string
          org_id?: string
          start_date?: string
          status?: string
          target?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_goals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_sessions: {
        Row: {
          agent_talk_pct: number | null
          appointment_set: boolean | null
          channel: string | null
          coach_note: string | null
          costliest_moment: string | null
          created_at: string
          delivery: Json | null
          drill_again: string | null
          duration_seconds: number | null
          earn_30_seconds: number | null
          exchanges: number | null
          grade: string | null
          id: string
          level: number | null
          magic_words_missed: string | null
          magic_words_used: string | null
          mode: string | null
          motivation_discovery: number | null
          next_step_locked: number | null
          objection_handling: number | null
          one_thing_to_change: string | null
          org_id: string
          passed: boolean | null
          practice_mode: string | null
          raw_report: string | null
          scenario: string | null
          score_pct: number | null
          script_boss_session_id: string | null
          session_date: string
          source: string
          strongest_moment: string | null
          structure_covered: string | null
          talk_less_ratio: number | null
          the_ask: number | null
          total: number | null
          transcript: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_talk_pct?: number | null
          appointment_set?: boolean | null
          channel?: string | null
          coach_note?: string | null
          costliest_moment?: string | null
          created_at?: string
          delivery?: Json | null
          drill_again?: string | null
          duration_seconds?: number | null
          earn_30_seconds?: number | null
          exchanges?: number | null
          grade?: string | null
          id?: string
          level?: number | null
          magic_words_missed?: string | null
          magic_words_used?: string | null
          mode?: string | null
          motivation_discovery?: number | null
          next_step_locked?: number | null
          objection_handling?: number | null
          one_thing_to_change?: string | null
          org_id?: string
          passed?: boolean | null
          practice_mode?: string | null
          raw_report?: string | null
          scenario?: string | null
          score_pct?: number | null
          script_boss_session_id?: string | null
          session_date?: string
          source?: string
          strongest_moment?: string | null
          structure_covered?: string | null
          talk_less_ratio?: number | null
          the_ask?: number | null
          total?: number | null
          transcript?: Json | null
          user_id: string
        }
        Update: {
          agent_talk_pct?: number | null
          appointment_set?: boolean | null
          channel?: string | null
          coach_note?: string | null
          costliest_moment?: string | null
          created_at?: string
          delivery?: Json | null
          drill_again?: string | null
          duration_seconds?: number | null
          earn_30_seconds?: number | null
          exchanges?: number | null
          grade?: string | null
          id?: string
          level?: number | null
          magic_words_missed?: string | null
          magic_words_used?: string | null
          mode?: string | null
          motivation_discovery?: number | null
          next_step_locked?: number | null
          objection_handling?: number | null
          one_thing_to_change?: string | null
          org_id?: string
          passed?: boolean | null
          practice_mode?: string | null
          raw_report?: string | null
          scenario?: string | null
          score_pct?: number | null
          script_boss_session_id?: string | null
          session_date?: string
          source?: string
          strongest_moment?: string | null
          structure_covered?: string | null
          talk_less_ratio?: number | null
          the_ask?: number | null
          total?: number | null
          transcript?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      production_goals: {
        Row: {
          annual_focus: string | null
          annual_gci_goal: number | null
          annual_units_goal: number | null
          annual_volume_goal: number | null
          created_at: string
          id: string
          monthly_goals: Json | null
          monthly_plan: Json | null
          org_id: string | null
          plan_assumptions: Json | null
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          annual_focus?: string | null
          annual_gci_goal?: number | null
          annual_units_goal?: number | null
          annual_volume_goal?: number | null
          created_at?: string
          id?: string
          monthly_goals?: Json | null
          monthly_plan?: Json | null
          org_id?: string | null
          plan_assumptions?: Json | null
          updated_at?: string
          user_id: string
          year: number
        }
        Update: {
          annual_focus?: string | null
          annual_gci_goal?: number | null
          annual_units_goal?: number | null
          annual_volume_goal?: number | null
          created_at?: string
          id?: string
          monthly_goals?: Json | null
          monthly_plan?: Json | null
          org_id?: string | null
          plan_assumptions?: Json | null
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "production_goals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          access_expires_at: string | null
          agent_slug: string | null
          avatar_url: string | null
          coaching_history_seed: string | null
          created_at: string
          display_title: string | null
          email: string | null
          fub_account: string
          fub_user_email: string | null
          fub_user_id: number | null
          full_name: string | null
          id: string
          include_in_all_conversations: boolean
          include_in_team_coaching: boolean
          is_demo_account: boolean
          launchpad_track: string | null
          member_type: string
          mentor_id: string | null
          org_id: string | null
          signature_emoji: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_expires_at?: string | null
          agent_slug?: string | null
          avatar_url?: string | null
          coaching_history_seed?: string | null
          created_at?: string
          display_title?: string | null
          email?: string | null
          fub_account?: string
          fub_user_email?: string | null
          fub_user_id?: number | null
          full_name?: string | null
          id: string
          include_in_all_conversations?: boolean
          include_in_team_coaching?: boolean
          is_demo_account?: boolean
          launchpad_track?: string | null
          member_type?: string
          mentor_id?: string | null
          org_id?: string | null
          signature_emoji?: string | null
          updated_at?: string
        }
        Update: {
          access_expires_at?: string | null
          agent_slug?: string | null
          avatar_url?: string | null
          coaching_history_seed?: string | null
          created_at?: string
          display_title?: string | null
          email?: string | null
          fub_account?: string
          fub_user_email?: string | null
          fub_user_id?: number | null
          full_name?: string | null
          id?: string
          include_in_all_conversations?: boolean
          include_in_team_coaching?: boolean
          is_demo_account?: boolean
          launchpad_track?: string | null
          member_type?: string
          mentor_id?: string | null
          org_id?: string | null
          signature_emoji?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles_backup_pre_launchpad_20260811: {
        Row: {
          access_expires_at: string | null
          avatar_url: string | null
          coaching_history_seed: string | null
          created_at: string | null
          email: string | null
          fub_account: string | null
          fub_user_id: number | null
          full_name: string | null
          id: string | null
          is_demo_account: boolean | null
          org_id: string | null
          signature_emoji: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_expires_at?: string | null
          avatar_url?: string | null
          coaching_history_seed?: string | null
          created_at?: string | null
          email?: string | null
          fub_account?: string | null
          fub_user_id?: number | null
          full_name?: string | null
          id?: string | null
          is_demo_account?: boolean | null
          org_id?: string | null
          signature_emoji?: string | null
          updated_at?: string | null
        }
        Update: {
          access_expires_at?: string | null
          avatar_url?: string | null
          coaching_history_seed?: string | null
          created_at?: string | null
          email?: string | null
          fub_account?: string | null
          fub_user_id?: number | null
          full_name?: string | null
          id?: string | null
          is_demo_account?: boolean | null
          org_id?: string | null
          signature_emoji?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      recruiting_pipeline: {
        Row: {
          accepted: number
          avg_agent_production: number
          created_at: string
          created_by: string
          id: string
          interviews: number
          notes: string | null
          offers: number
          org_id: string | null
          quarter: number
          recruiting_leads: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          accepted?: number
          avg_agent_production?: number
          created_at?: string
          created_by: string
          id?: string
          interviews?: number
          notes?: string | null
          offers?: number
          org_id?: string | null
          quarter?: number
          recruiting_leads?: number
          updated_at?: string
          year?: number
        }
        Update: {
          accepted?: number
          avg_agent_production?: number
          created_at?: string
          created_by?: string
          id?: string
          interviews?: number
          notes?: string | null
          offers?: number
          org_id?: string | null
          quarter?: number
          recruiting_leads?: number
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "recruiting_pipeline_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_activities: {
        Row: {
          activity_type: string
          amount: number | null
          client_name: string | null
          created_at: string
          description: string | null
          id: string
          org_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          amount?: number | null
          client_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_type?: string
          amount?: number | null
          client_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_metrics: {
        Row: {
          created_at: string
          current_value: number
          id: string
          metric_name: string
          org_id: string | null
          period: string
          target_value: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_value?: number
          id?: string
          metric_name: string
          org_id?: string | null
          period?: string
          target_value: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_value?: number
          id?: string
          metric_name?: string
          org_id?: string | null
          period?: string
          target_value?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_metrics_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      script_boss_instructions: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          org_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          org_id?: string
          version: number
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          org_id?: string
          version?: number
        }
        Relationships: []
      }
      script_boss_scenarios: {
        Row: {
          active: boolean
          category: string | null
          created_at: string
          description: string
          id: string
          is_custom: boolean
          level: number | null
          name: string
          number: number | null
          org_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          created_at?: string
          description?: string
          id?: string
          is_custom?: boolean
          level?: number | null
          name: string
          number?: number | null
          org_id?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          created_at?: string
          description?: string
          id?: string
          is_custom?: boolean
          level?: number | null
          name?: string
          number?: number | null
          org_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      script_boss_sessions: {
        Row: {
          channel: string | null
          custom_situation: string | null
          difficulty: string
          ended_at: string | null
          id: string
          instructions_version: number | null
          level: number | null
          mode: string
          org_id: string
          practice_mode: string
          practice_session_id: string | null
          scenario_id: string | null
          scenario_name: string
          started_at: string
          status: string
          timing: NonNullable<Json>
          transcript: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          custom_situation?: string | null
          difficulty?: string
          ended_at?: string | null
          id?: string
          instructions_version?: number | null
          level?: number | null
          mode?: string
          org_id: string
          practice_mode?: string
          practice_session_id?: string | null
          scenario_id?: string | null
          scenario_name: string
          started_at?: string
          status?: string
          timing?: NonNullable<Json>
          transcript?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          channel?: string | null
          custom_situation?: string | null
          difficulty?: string
          ended_at?: string | null
          id?: string
          instructions_version?: number | null
          level?: number | null
          mode?: string
          org_id?: string
          practice_mode?: string
          practice_session_id?: string | null
          scenario_id?: string | null
          scenario_name?: string
          started_at?: string
          status?: string
          timing?: NonNullable<Json>
          transcript?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      script_boss_trainees: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          monthly_cap_usd: number | null
          org_id: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          monthly_cap_usd?: number | null
          org_id?: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          monthly_cap_usd?: number | null
          org_id?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      script_boss_usage: {
        Row: {
          cost_usd: number
          created_at: string
          id: string
          kind: string
          org_id: string
          session_id: string | null
          units: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number
          created_at?: string
          id?: string
          kind: string
          org_id: string
          session_id?: string | null
          units?: number
          user_id: string
        }
        Update: {
          cost_usd?: number
          created_at?: string
          id?: string
          kind?: string
          org_id?: string
          session_id?: string | null
          units?: number
          user_id?: string
        }
        Relationships: []
      }
      script_levels: {
        Row: {
          description: string
          grading_notes: string
          id: string
          level: number
          name: string
          org_id: string
          pass_pct: number
          passes_required: number
          persona_prompt: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string
          grading_notes?: string
          id?: string
          level: number
          name: string
          org_id: string
          pass_pct?: number
          passes_required?: number
          persona_prompt?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          description?: string
          grading_notes?: string
          id?: string
          level?: number
          name?: string
          org_id?: string
          pass_pct?: number
          passes_required?: number
          persona_prompt?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "script_levels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      submission_slack_channels: {
        Row: {
          channel_id: string | null
          channel_name: string | null
          form_type: string
          org_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id?: string | null
          channel_name?: string | null
          form_type: string
          org_id: string
          updated_at?: string
        }
        Update: {
          channel_id?: string | null
          channel_name?: string | null
          form_type?: string
          org_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "submission_slack_channels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      submissions: {
        Row: {
          agent_name: string | null
          attachments: Json | null
          bmo_flyers_needed: string | null
          bmo_rep_needed: string | null
          bra_reco_files: Json | null
          buyer_emails: string | null
          buyer_names: string | null
          buyer_phones: string | null
          client_name: string | null
          client_occupation: string | null
          closing_date: string | null
          condition_due_financing: string | null
          condition_due_home_inspection: string | null
          condition_due_other: string | null
          condition_due_sbp: string | null
          condition_due_status: string | null
          condition_other_description: string | null
          conditional_price: number | null
          cooperating_commission: string | null
          created_at: string
          door_knockers: boolean | null
          door_knockers_needed: string | null
          door_knockers_quantity: string | null
          feature_sheets: boolean | null
          feature_sheets_needed: string | null
          fintracker_files: Json | null
          firm_price: number | null
          form_type: string
          id: string
          ids_files: Json | null
          invoice_amount: number | null
          invoice_date: string | null
          invoice_file_path: string | null
          lender_name_contact: string | null
          list_price: number | null
          listing_date: string | null
          listing_notes: string | null
          notes: string | null
          occupancy: string | null
          open_house_date: string | null
          open_house_time: string | null
          org_id: string | null
          other_docs_files: Json | null
          photography_package: string | null
          property_address: string | null
          purchase_price: number | null
          second_date: string | null
          second_time: string | null
          seller_emails: string | null
          seller_names: string | null
          seller_phones: string | null
          slack_channel_id: string | null
          slack_error: string | null
          slack_files_uploaded: number | null
          slack_posted_at: string | null
          slack_ts: string | null
          staging_consult: boolean | null
          status: string
          submission_type: string | null
          updated_at: string
          user_id: string
          vendor_name: string | null
          vendor_type: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name?: string | null
          attachments?: Json | null
          bmo_flyers_needed?: string | null
          bmo_rep_needed?: string | null
          bra_reco_files?: Json | null
          buyer_emails?: string | null
          buyer_names?: string | null
          buyer_phones?: string | null
          client_name?: string | null
          client_occupation?: string | null
          closing_date?: string | null
          condition_due_financing?: string | null
          condition_due_home_inspection?: string | null
          condition_due_other?: string | null
          condition_due_sbp?: string | null
          condition_due_status?: string | null
          condition_other_description?: string | null
          conditional_price?: number | null
          cooperating_commission?: string | null
          created_at?: string
          door_knockers?: boolean | null
          door_knockers_needed?: string | null
          door_knockers_quantity?: string | null
          feature_sheets?: boolean | null
          feature_sheets_needed?: string | null
          fintracker_files?: Json | null
          firm_price?: number | null
          form_type: string
          id?: string
          ids_files?: Json | null
          invoice_amount?: number | null
          invoice_date?: string | null
          invoice_file_path?: string | null
          lender_name_contact?: string | null
          list_price?: number | null
          listing_date?: string | null
          listing_notes?: string | null
          notes?: string | null
          occupancy?: string | null
          open_house_date?: string | null
          open_house_time?: string | null
          org_id?: string | null
          other_docs_files?: Json | null
          photography_package?: string | null
          property_address?: string | null
          purchase_price?: number | null
          second_date?: string | null
          second_time?: string | null
          seller_emails?: string | null
          seller_names?: string | null
          seller_phones?: string | null
          slack_channel_id?: string | null
          slack_error?: string | null
          slack_files_uploaded?: number | null
          slack_posted_at?: string | null
          slack_ts?: string | null
          staging_consult?: boolean | null
          status?: string
          submission_type?: string | null
          updated_at?: string
          user_id: string
          vendor_name?: string | null
          vendor_type?: string | null
        }
        Update: {
          agent_name?: string | null
          attachments?: Json | null
          bmo_flyers_needed?: string | null
          bmo_rep_needed?: string | null
          bra_reco_files?: Json | null
          buyer_emails?: string | null
          buyer_names?: string | null
          buyer_phones?: string | null
          client_name?: string | null
          client_occupation?: string | null
          closing_date?: string | null
          condition_due_financing?: string | null
          condition_due_home_inspection?: string | null
          condition_due_other?: string | null
          condition_due_sbp?: string | null
          condition_due_status?: string | null
          condition_other_description?: string | null
          conditional_price?: number | null
          cooperating_commission?: string | null
          created_at?: string
          door_knockers?: boolean | null
          door_knockers_needed?: string | null
          door_knockers_quantity?: string | null
          feature_sheets?: boolean | null
          feature_sheets_needed?: string | null
          fintracker_files?: Json | null
          firm_price?: number | null
          form_type?: string
          id?: string
          ids_files?: Json | null
          invoice_amount?: number | null
          invoice_date?: string | null
          invoice_file_path?: string | null
          lender_name_contact?: string | null
          list_price?: number | null
          listing_date?: string | null
          listing_notes?: string | null
          notes?: string | null
          occupancy?: string | null
          open_house_date?: string | null
          open_house_time?: string | null
          org_id?: string | null
          other_docs_files?: Json | null
          photography_package?: string | null
          property_address?: string | null
          purchase_price?: number | null
          second_date?: string | null
          second_time?: string | null
          seller_emails?: string | null
          seller_names?: string | null
          seller_phones?: string | null
          slack_channel_id?: string | null
          slack_error?: string | null
          slack_files_uploaded?: number | null
          slack_posted_at?: string | null
          slack_ts?: string | null
          staging_consult?: boolean | null
          status?: string
          submission_type?: string | null
          updated_at?: string
          user_id?: string
          vendor_name?: string | null
          vendor_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "submissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          org_id: string | null
          sender_type: string
          sender_user_id: string | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          org_id?: string | null
          sender_type: string
          sender_user_id?: string | null
          ticket_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          org_id?: string | null
          sender_type?: string
          sender_user_id?: string | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_admin_id: string | null
          context_metadata: NonNullable<Json>
          context_route: string | null
          created_at: string
          escalated_at: string | null
          escalation_reason: string | null
          id: string
          org_id: string | null
          priority: string
          resolved_at: string | null
          status: string
          subject: string | null
          updated_at: string
          user_email: string
          user_id: string
          user_type: string
        }
        ComputedFields: never
        Insert: {
          assigned_admin_id?: string | null
          context_metadata?: NonNullable<Json>
          context_route?: string | null
          created_at?: string
          escalated_at?: string | null
          escalation_reason?: string | null
          id?: string
          org_id?: string | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_email: string
          user_id: string
          user_type: string
        }
        Update: {
          assigned_admin_id?: string | null
          context_metadata?: NonNullable<Json>
          context_route?: string | null
          created_at?: string
          escalated_at?: string | null
          escalation_reason?: string | null
          id?: string
          org_id?: string | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_email?: string
          user_id?: string
          user_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      temp_password_grants: {
        Row: {
          created_at: string
          expired_at: string | null
          expires_at: string
          id: string
          issued_by: string
          org_id: string | null
          portal_id: string | null
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expired_at?: string | null
          expires_at: string
          id?: string
          issued_by: string
          org_id?: string | null
          portal_id?: string | null
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expired_at?: string | null
          expires_at?: string
          id?: string
          issued_by?: string
          org_id?: string | null
          portal_id?: string | null
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      training_documents: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          org_id: string
          title: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id: string
          title: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          org_id?: string
          title?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      transaction_milestones: {
        Row: {
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          org_id: string | null
          sort_order: number | null
          status: string
          title: string
          transaction_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          org_id?: string | null
          sort_order?: number | null
          status?: string
          title: string
          transaction_id: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          org_id?: string | null
          sort_order?: number | null
          status?: string
          title?: string
          transaction_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "transaction_milestones_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_milestones_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "client_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weekly_411: {
        Row: {
          appointments_actual: number | null
          appointments_goal: number | null
          appointments_held: number | null
          appointments_set: number | null
          calls_actual: number | null
          calls_connected: number | null
          calls_goal: number | null
          calls_outbound: number | null
          calls_total: number | null
          challenges: string | null
          connects: number | null
          contacts_goal: number | null
          contacts_held: number | null
          contacts_made: number | null
          contacts_per_live_deal: number | null
          contacts_unstaged: number | null
          contracts_actual: number | null
          contracts_goal: number | null
          contracts_signed: number | null
          conversations: number | null
          created_at: string
          database_size: number | null
          deals_active: number | null
          deals_created: number | null
          dials: number | null
          doors_knocked: number | null
          firm_deals: number | null
          fub_agreements: number | null
          fub_appointments_held: number | null
          fub_appointments_set: number | null
          fub_closed: number | null
          fub_closed_units: number | null
          fub_conversations: number | null
          fub_emails_sent: number | null
          fub_gci: number | null
          fub_pending: number | null
          fub_pipeline_adds: number | null
          fub_raw: Json | null
          fub_speed_to_lead_minutes: number | null
          fub_sync_error: string | null
          fub_sync_status: string | null
          fub_synced_at: string | null
          fub_user_id: number | null
          id: string
          leads_claimed_from_pond: number | null
          leads_received: number | null
          listings_actual: number | null
          listings_goal: number | null
          new_leads: number | null
          next_steps: string | null
          notes: string | null
          org_id: string | null
          personal_priority_1: string | null
          personal_priority_1_completed: boolean | null
          personal_priority_2: string | null
          personal_priority_2_completed: boolean | null
          personal_priority_3: string | null
          personal_priority_3_completed: boolean | null
          pipeline_additions: number | null
          priority_1: string | null
          priority_1_completed: boolean | null
          priority_2: string | null
          priority_2_completed: boolean | null
          priority_3: string | null
          priority_3_completed: boolean | null
          priority_4: string | null
          priority_4_completed: boolean | null
          speed_to_first_touch_minutes: number | null
          talk_time_minutes: number | null
          talk_time_seconds: number | null
          texts_received: number | null
          texts_sent: number | null
          updated_at: string
          user_id: string
          week_start_date: string
          wins: string | null
        }
        ComputedFields: never
        Insert: {
          appointments_actual?: number | null
          appointments_goal?: number | null
          appointments_held?: number | null
          appointments_set?: number | null
          calls_actual?: number | null
          calls_connected?: number | null
          calls_goal?: number | null
          calls_outbound?: number | null
          calls_total?: number | null
          challenges?: string | null
          connects?: number | null
          contacts_goal?: number | null
          contacts_held?: number | null
          contacts_made?: number | null
          contacts_per_live_deal?: number | null
          contacts_unstaged?: number | null
          contracts_actual?: number | null
          contracts_goal?: number | null
          contracts_signed?: number | null
          conversations?: number | null
          created_at?: string
          database_size?: number | null
          deals_active?: number | null
          deals_created?: number | null
          dials?: number | null
          doors_knocked?: number | null
          firm_deals?: number | null
          fub_agreements?: number | null
          fub_appointments_held?: number | null
          fub_appointments_set?: number | null
          fub_closed?: number | null
          fub_closed_units?: number | null
          fub_conversations?: number | null
          fub_emails_sent?: number | null
          fub_gci?: number | null
          fub_pending?: number | null
          fub_pipeline_adds?: number | null
          fub_raw?: Json | null
          fub_speed_to_lead_minutes?: number | null
          fub_sync_error?: string | null
          fub_sync_status?: string | null
          fub_synced_at?: string | null
          fub_user_id?: number | null
          id?: string
          leads_claimed_from_pond?: number | null
          leads_received?: number | null
          listings_actual?: number | null
          listings_goal?: number | null
          new_leads?: number | null
          next_steps?: string | null
          notes?: string | null
          org_id?: string | null
          personal_priority_1?: string | null
          personal_priority_1_completed?: boolean | null
          personal_priority_2?: string | null
          personal_priority_2_completed?: boolean | null
          personal_priority_3?: string | null
          personal_priority_3_completed?: boolean | null
          pipeline_additions?: number | null
          priority_1?: string | null
          priority_1_completed?: boolean | null
          priority_2?: string | null
          priority_2_completed?: boolean | null
          priority_3?: string | null
          priority_3_completed?: boolean | null
          priority_4?: string | null
          priority_4_completed?: boolean | null
          speed_to_first_touch_minutes?: number | null
          talk_time_minutes?: number | null
          talk_time_seconds?: number | null
          texts_received?: number | null
          texts_sent?: number | null
          updated_at?: string
          user_id: string
          week_start_date: string
          wins?: string | null
        }
        Update: {
          appointments_actual?: number | null
          appointments_goal?: number | null
          appointments_held?: number | null
          appointments_set?: number | null
          calls_actual?: number | null
          calls_connected?: number | null
          calls_goal?: number | null
          calls_outbound?: number | null
          calls_total?: number | null
          challenges?: string | null
          connects?: number | null
          contacts_goal?: number | null
          contacts_held?: number | null
          contacts_made?: number | null
          contacts_per_live_deal?: number | null
          contacts_unstaged?: number | null
          contracts_actual?: number | null
          contracts_goal?: number | null
          contracts_signed?: number | null
          conversations?: number | null
          created_at?: string
          database_size?: number | null
          deals_active?: number | null
          deals_created?: number | null
          dials?: number | null
          doors_knocked?: number | null
          firm_deals?: number | null
          fub_agreements?: number | null
          fub_appointments_held?: number | null
          fub_appointments_set?: number | null
          fub_closed?: number | null
          fub_closed_units?: number | null
          fub_conversations?: number | null
          fub_emails_sent?: number | null
          fub_gci?: number | null
          fub_pending?: number | null
          fub_pipeline_adds?: number | null
          fub_raw?: Json | null
          fub_speed_to_lead_minutes?: number | null
          fub_sync_error?: string | null
          fub_sync_status?: string | null
          fub_synced_at?: string | null
          fub_user_id?: number | null
          id?: string
          leads_claimed_from_pond?: number | null
          leads_received?: number | null
          listings_actual?: number | null
          listings_goal?: number | null
          new_leads?: number | null
          next_steps?: string | null
          notes?: string | null
          org_id?: string | null
          personal_priority_1?: string | null
          personal_priority_1_completed?: boolean | null
          personal_priority_2?: string | null
          personal_priority_2_completed?: boolean | null
          personal_priority_3?: string | null
          personal_priority_3_completed?: boolean | null
          pipeline_additions?: number | null
          priority_1?: string | null
          priority_1_completed?: boolean | null
          priority_2?: string | null
          priority_2_completed?: boolean | null
          priority_3?: string | null
          priority_3_completed?: boolean | null
          priority_4?: string | null
          priority_4_completed?: boolean | null
          speed_to_first_touch_minutes?: number | null
          talk_time_minutes?: number | null
          talk_time_seconds?: number | null
          texts_received?: number | null
          texts_sent?: number | null
          updated_at?: string
          user_id?: string
          week_start_date?: string
          wins?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "weekly_411_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      portal_sides: {
        Row: {
          has_buy: boolean | null
          has_sell: boolean | null
          portal_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_detach_client_login: { Args: { _user_id: string }; Returns: number }
      admin_purge_org: { Args: { _org_id: string }; Returns: Json }
      admin_reassign_agent_records: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      admin_release_user_refs: {
        Args: { _fallback: string; _user_id: string }
        Returns: undefined
      }
      can_access_portal: {
        Args: { _portal_id: string; _user_id: string }
        Returns: boolean
      }
      can_use_script_boss: { Args: { _uid: string }; Returns: boolean }
      check_table_grants: {
        Args: { _tables: string[] }
        Returns: {
          can_delete: boolean
          can_insert: boolean
          can_select: boolean
          can_update: boolean
          rls_enabled: boolean
          table_exists: boolean
          table_name: string
        }[]
      }
      claim_org_invite: {
        Args: { _full_name?: string; _token: string }
        Returns: string
      }
      claim_portal_for_user: { Args: { _user_id: string }; Returns: string }
      claim_portal_invite: {
        Args: { _full_name?: string; _token: string }
        Returns: string
      }
      create_org_invite: {
        Args: {
          _email: string
          _full_name?: string
          _role?: Database["public"]["Enums"]["app_role"]
        }
        Returns: {
          expires_at: string
          token: string
        }[]
      }
      create_org_owner_invite: {
        Args: { _email: string; _full_name?: string; _org_id: string }
        Returns: {
          expires_at: string
          token: string
        }[]
      }
      create_portal_invite: {
        Args: { _portal_id: string }
        Returns: {
          expires_at: string
          token: string
        }[]
      }
      current_user_org_id: { Args: Record<PropertyKey, never>; Returns: string }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_instance_secret: { Args: { _key: string }; Returns: string }
      get_org_secret: {
        Args: { _key: string; _org_id: string }
        Returns: string
      }
      get_portal_participants: {
        Args: { _portal_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          is_client: boolean
          role_label: string
          sort_order: number
          user_id: string
        }[]
      }
      get_portal_realtor: {
        Args: { _portal_id: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          id: string
        }[]
      }
      get_team_agents: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_cma_version: { Args: { report_id: string }; Returns: undefined }
      is_admin_or_owner: { Args: { _user_id: string }; Returns: boolean }
      is_client: { Args: { _user_id: string }; Returns: boolean }
      is_company_plan_viewer: { Args: { _org: string }; Returns: boolean }
      is_demo_account: { Args: { _user_id: string }; Returns: boolean }
      is_mentor_of: { Args: { _agent_id: string }; Returns: boolean }
      is_operations: { Args: { _user_id: string }; Returns: boolean }
      is_strict_owner: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_team_member: { Args: { _user_id: string }; Returns: boolean }
      list_agent_options: {
        Args: { _include_demo?: boolean }
        Returns: {
          email: string
          full_name: string
          id: string
          member_type: string
        }[]
      }
      mark_portal_messages_seen: {
        Args: { _portal_id: string }
        Returns: undefined
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      org_has_integration: { Args: { _key: string }; Returns: boolean }
      owns_portal: {
        Args: { _portal_id: string; _user_id: string }
        Returns: boolean
      }
      planning_deadline: {
        Args: { _org_id: string; _year: number }
        Returns: string
      }
      portal_object_accessible: { Args: { _name: string }; Returns: boolean }
      portal_object_in_my_org: { Args: { _name: string }; Returns: boolean }
      portal_send_email: {
        Args: {
          _data: Json
          _idempotency_key: string
          _recipient: string
          _template: string
        }
        Returns: undefined
      }
      portal_should_email: {
        Args: { _portal_id: string; _type: string }
        Returns: boolean
      }
      provision_organization: {
        Args: {
          _app_name?: string
          _brokerage_name?: string
          _logo_url?: string
          _mark_url?: string
          _name: string
          _primary_color?: string
          _seat_limit?: number
          _short_name?: string
          _slug: string
          _support_email?: string
          _text_color?: string
          _tier?: string
          _website_domain?: string
        }
        Returns: string
      }
      public_agent_open_house: {
        Args: { _agent_slug: string }
        Returns: {
          active_slug: string
          agent_avatar_url: string
          agent_email: string
          agent_name: string
          house_address: string
          house_ends_at: string
          house_starts_at: string
          status: string
        }[]
      }
      public_open_house: {
        Args: { _slug: string }
        Returns: {
          address: string
          city: string
          cover_photo_url: string
          custom_question_1: string
          custom_question_2: string
          custom_question_3: string
          disclosure_text: string
          ends_at: string
          hosting_agent_avatar_url: string
          hosting_agent_email: string
          hosting_agent_name: string
          id: string
          list_price: number
          mls_number: string
          require_phone: boolean
          search_url_template: string
          slug: string
          starts_at: string
        }[]
      }
      public_open_house_buyer_report: {
        Args: { _token: string }
        Returns: {
          address: string
          city: string
          cover_photo_url: string
          featured_listings: Json
          first_name: string
          hosting_agent_email: string
          hosting_agent_name: string
          intent: string
          list_price: number
          search_url_template: string
          timeline: string
        }[]
      }
      public_open_house_seller_report: {
        Args: { _slug: string }
        Returns: {
          address: string
          city: string
          cold: number
          condition_feedback: Json
          cover_photo_url: string
          doors_knocked: number
          ends_at: string
          home_to_sell: number
          hosting_agent_email: string
          hosting_agent_name: string
          hot: number
          list_price: number
          notes: string
          price_feedback: Json
          spoken_to_lender: number
          starts_at: string
          visitors: number
          warm: number
          with_agent: number
        }[]
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      record_weekly_411_actuals: {
        Args: {
          _actuals: Json
          _agent_email: string
          _note?: string
          _week_start: string
        }
        Returns: Json
      }
      report_portal_claim_failure: {
        Args: { _error: string; _token: string }
        Returns: undefined
      }
      resolve_org_by_host: {
        Args: { _host: string }
        Returns: {
          app_name: string
          branding_logo_url: string
          branding_mark_url: string
          branding_primary_color: string
          branding_text_color: string
          brokerage_name: string
          id: string
          name: string
          short_name: string
          slug: string
        }[]
      }
      revoke_org_invite: { Args: { _invite_id: string }; Returns: undefined }
      set_instance_secret: {
        Args: { _actor: string; _key: string; _value: string }
        Returns: undefined
      }
      set_my_org_secret: {
        Args: { _key: string; _value: string }
        Returns: undefined
      }
      set_org_secret: {
        Args: { _actor: string; _key: string; _org_id: string; _value: string }
        Returns: undefined
      }
      submit_agent_qr_lead: {
        Args: {
          _agent_slug: string
          _email: string
          _first_name: string
          _intent: string
          _last_name: string
          _phone: string
        }
        Returns: undefined
      }
      submit_open_house_visitor:
        | {
            Args: {
              _agent_name: string
              _client_captured_at: string
              _custom_answers: Json
              _disclosure_accepted: boolean
              _email: string
              _first_name: string
              _has_home_to_sell: string
              _intent: string
              _last_name: string
              _lender_status: string
              _notes: string
              _phone: string
              _slug: string
              _timeline: string
              _working_with_agent: boolean
            }
            Returns: undefined
          }
        | {
            Args: {
              _agent_name: string
              _casl_consent: boolean
              _client_captured_at: string
              _custom_answers: Json
              _disclosure_accepted: boolean
              _email: string
              _first_name: string
              _has_home_to_sell: string
              _intent: string
              _last_name: string
              _lender_status: string
              _notes: string
              _phone: string
              _slug: string
              _timeline: string
              _working_with_agent: boolean
            }
            Returns: undefined
          }
      topic_in_my_org: { Args: { _topic: string }; Returns: boolean }
      user_in_my_org: { Args: { _user_id: string }; Returns: boolean }
      validate_org_invite: {
        Args: { _token: string }
        Returns: {
          email: string
          full_name: string
          org_id: string
          org_name: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
        }[]
      }
      validate_portal_invite: {
        Args: { _token: string }
        Returns: {
          email: string
          full_name: string
          portal_id: string
          status: string
        }[]
      }
    }
    Enums: {
      activity_type:
        | "call"
        | "appointment"
        | "showing"
        | "follow_up"
        | "email"
        | "meeting"
        | "other"
      app_role: "owner" | "admin" | "agent" | "planning_access" | "operations"
      deal_stage:
        | "lead"
        | "contacted"
        | "showing"
        | "offer"
        | "under_contract"
        | "closed"
        | "lost"
      portal_message_sender: "client" | "agent" | "ops"
      portal_photo_category: "property" | "milestone"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      activity_type: [
        "call",
        "appointment",
        "showing",
        "follow_up",
        "email",
        "meeting",
        "other",
      ],
      app_role: ["owner", "admin", "agent", "planning_access", "operations"],
      deal_stage: [
        "lead",
        "contacted",
        "showing",
        "offer",
        "under_contract",
        "closed",
        "lost",
      ],
      portal_message_sender: ["client", "agent", "ops"],
      portal_photo_category: ["property", "milestone"],
    },
  },
} as const
