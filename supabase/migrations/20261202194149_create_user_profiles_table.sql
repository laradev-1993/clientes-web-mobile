/*Relación de 1 a 1 con auth.users*/
create table user_profiles (
    id uuid primary key references auth.users,
    email text not null, 
    display_name text,
    bio text,
    created_at timestamptz default now()
);