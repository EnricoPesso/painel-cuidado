export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      doses: {
        Row: {
          confirmado_em: string | null
          id: string
          medicacao_id: string
          previsto_para: string
          status: Database["public"]["Enums"]["status_dose"]
        }
        Insert: {
          confirmado_em?: string | null
          id?: string
          medicacao_id: string
          previsto_para: string
          status?: Database["public"]["Enums"]["status_dose"]
        }
        Update: {
          confirmado_em?: string | null
          id?: string
          medicacao_id?: string
          previsto_para?: string
          status?: Database["public"]["Enums"]["status_dose"]
        }
        Relationships: [
          {
            foreignKeyName: "doses_medicacao_id_fkey"
            columns: ["medicacao_id"]
            isOneToOne: false
            referencedRelation: "medicacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          criado_em: string
          id: string
          idoso_id: string
          lido_em: string | null
          payload: Json
          severidade: Database["public"]["Enums"]["severidade"]
          tipo: Database["public"]["Enums"]["tipo_evento"]
        }
        Insert: {
          criado_em?: string
          id?: string
          idoso_id: string
          lido_em?: string | null
          payload?: Json
          severidade: Database["public"]["Enums"]["severidade"]
          tipo: Database["public"]["Enums"]["tipo_evento"]
        }
        Update: {
          criado_em?: string
          id?: string
          idoso_id?: string
          lido_em?: string | null
          payload?: Json
          severidade?: Database["public"]["Enums"]["severidade"]
          tipo?: Database["public"]["Enums"]["tipo_evento"]
        }
        Relationships: [
          {
            foreignKeyName: "eventos_idoso_id_fkey"
            columns: ["idoso_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      medicacoes: {
        Row: {
          ativo: boolean
          criado_em: string
          horarios: string[]
          id: string
          idoso_id: string
          nome: string
        }
        Insert: {
          ativo?: boolean
          criado_em?: string
          horarios: string[]
          id?: string
          idoso_id: string
          nome: string
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          horarios?: string[]
          id?: string
          idoso_id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "medicacoes_idoso_id_fkey"
            columns: ["idoso_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      usuarios: {
        Row: {
          auth_id: string | null
          criado_em: string
          email: string | null
          id: string
          nome: string
          telefone: string | null
          tipo: Database["public"]["Enums"]["tipo_usuario"]
        }
        Insert: {
          auth_id?: string | null
          criado_em?: string
          email?: string | null
          id?: string
          nome: string
          telefone?: string | null
          tipo: Database["public"]["Enums"]["tipo_usuario"]
        }
        Update: {
          auth_id?: string | null
          criado_em?: string
          email?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["tipo_usuario"]
        }
        Relationships: []
      }
      vinculos: {
        Row: {
          criado_em: string
          filho_id: string
          id: string
          idoso_id: string
          nivel_permissao: Database["public"]["Enums"]["nivel_permissao"]
          status: Database["public"]["Enums"]["status_vinculo"]
        }
        Insert: {
          criado_em?: string
          filho_id: string
          id?: string
          idoso_id: string
          nivel_permissao?: Database["public"]["Enums"]["nivel_permissao"]
          status?: Database["public"]["Enums"]["status_vinculo"]
        }
        Update: {
          criado_em?: string
          filho_id?: string
          id?: string
          idoso_id?: string
          nivel_permissao?: Database["public"]["Enums"]["nivel_permissao"]
          status?: Database["public"]["Enums"]["status_vinculo"]
        }
        Relationships: [
          {
            foreignKeyName: "vinculos_filho_id_fkey"
            columns: ["filho_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vinculos_idoso_id_fkey"
            columns: ["idoso_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      nivel_permissao: "total" | "parcial"
      severidade: "baixa" | "media" | "alta"
      status_dose: "prevista" | "confirmada" | "perdida"
      status_vinculo: "pendente" | "ativo" | "revogado"
      tipo_evento: "golpe_suspeito" | "dose_perdida"
      tipo_usuario: "filho" | "idoso"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      nivel_permissao: ["total", "parcial"],
      severidade: ["baixa", "media", "alta"],
      status_dose: ["prevista", "confirmada", "perdida"],
      status_vinculo: ["pendente", "ativo", "revogado"],
      tipo_evento: ["golpe_suspeito", "dose_perdida"],
      tipo_usuario: ["filho", "idoso"],
    },
  },
} as const

