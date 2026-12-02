create table posts (
    id bigint primary key generated always as identity,
    user_id uuid not null references user_profiles(id),
    body text not null,
    created_at timestamptz default now()
);