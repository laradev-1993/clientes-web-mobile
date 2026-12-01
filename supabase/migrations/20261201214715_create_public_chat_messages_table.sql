CREATE TABLE public_chat_messages(
    id bigint primary key generated always as identity,
    email text,
    body text,
    created_at timestamptz default now()
);

-- Habilitar realtime a la tabla
ALTER PUBLICATION supabase_realtime ADD TABLE public_chat_messages;