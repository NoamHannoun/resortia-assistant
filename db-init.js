const { createClient } = require("@supabase/supabase-js");
require("dotenv").config({ path: ".env.local" });

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function initDb() {
  try {
    console.log("Creating tables...");

    const { data, error } = await supabase
      .from("enrichments")
      .select("*")
      .limit(0);

    if (error && error.code === "PGRST116") {
      console.log("Tables don't exist. Create them in Supabase SQL editor.");
      console.log("Copy this SQL and run it in Supabase > SQL Editor:");
      console.log(`
create table if not exists enrichments (
  id bigint primary key generated always as identity,
  message_id text not null unique,
  category text,
  summary text,
  needs_reply boolean,
  created_at timestamp default now()
);

create table if not exists teaching_examples (
  id bigint primary key generated always as identity,
  message_id text not null,
  action text,
  original_summary text,
  edited_summary text,
  created_at timestamp default now()
);

create table if not exists rule_overrides (
  id bigint primary key generated always as identity,
  pattern text not null,
  category text,
  created_at timestamp default now()
);
      `);
      return;
    }

    console.log("✓ Tables exist and are accessible");
  } catch (error) {
    console.error("Error:", error.message);
  }
}

initDb();
