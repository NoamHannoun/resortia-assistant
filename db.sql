-- Phase 1a: enrichments table
create table if not exists enrichments (
  id bigint primary key generated always as identity,
  message_id text not null unique,
  category text,
  summary text,
  needs_reply boolean,
  created_at timestamp default now()
);

-- Phase 1d: teaching examples
create table if not exists teaching_examples (
  id bigint primary key generated always as identity,
  message_id text not null,
  action text, -- 'accept', 'edit', 'dismiss'
  original_summary text,
  edited_summary text,
  created_at timestamp default now()
);

-- Rule overrides for explicit rules
create table if not exists rule_overrides (
  id bigint primary key generated always as identity,
  pattern text not null,
  category text,
  created_at timestamp default now()
);
