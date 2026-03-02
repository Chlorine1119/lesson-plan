export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type Database = {
  public: {
    Tables: {
      lesson_plans: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          cohort_id: string | null;
          title: string;
          mode: "integrate" | "generate" | "hybrid";
          skeleton: Json;
          status: "draft" | "reviewing" | "final";
          created_at: string;
          updated_at: string;
        };
      };
    };
  };
};
