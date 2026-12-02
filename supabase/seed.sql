/*
    Función para crear un usuario con perfil. 
*/
CREATE OR REPLACE FUNCTION public.create_user_with_profile(
        email text,
        password text,
        display_name text,
        bio text
) RETURNS uuid AS $$
    declare
    user_id uuid;
    encrypted_pw text;
  BEGIN
    user_id := gen_random_uuid();
    encrypted_pw := crypt(password, gen_salt('bf', 12));

    INSERT INTO auth.users
        (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, recovery_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
        VALUES  
        ('00000000-0000-0000-0000-000000000000', user_id, 'authenticated', 'authenticated', email, encrypted_pw, now() at time zone 'utc', now() at time zone 'utc', now() at time zone 'utc', '{"provider":"email","providers":["email"]}', '{}', now() at time zone 'utc', now() at time zone 'utc', '', '', '', ''); 
    
    INSERT INTO auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    VALUES
        (gen_random_uuid(), user_id, user_id, format('{"sub":"%s","email":"%s"}', user_id::text, email)::jsonb, 'email', now() at time zone 'utc', now() at time zone 'utc', now() at time zone 'utc');

    INSERT INTO public.user_profiles (id, email, display_name, bio)
    VALUES
        (user_id, email, display_name, bio);

    RETURN user_id;
    END;
    $$ LANGUAGE plpgsql; 

DO $$
    BEGIN
        PERFORM public.create_user_with_profile('maria@chat.com', '123456','mariaRM', 'Diseñadora curiosa por la realidad mixta. Me gusta explorar experiencias inmersivas y compartir lo que voy descubriendo.');
        PERFORM public.create_user_with_profile('elisa@chat.com', '123456','elisaTech', 'Amante de la tecnología en todos sus aspectos. Explorando mundos inmersivos y compartiendo descubrimientos.');
    END;
$$;

INSERT INTO public_chat_messages (email, body, created_at)
VALUES ('elisa@chat.com', 'Hola! No saben, Probé una nueva experiencia de realidad aumentada.', '2026-11-03 07:10:12+00:00'),
    ('maria@chat.com', 'Y ¿qué te pareció?', '2026-11-03 07:11:21+00:00'),
    ('elisa@chat.com', 'Me sorprendió muchísimo el nivel de interacción', '2026-11-03 08:30:12+00:00');

INSERT INTO posts (user_id, body, created_at)
SELECT id, 'Probé unas gafas de realidad mixta para diseñar por primera vez. ¡Increíble!', '2026-11-03 09:00:00+00'
FROM user_profiles WHERE email = 'maria@chat.com';

INSERT INTO posts (user_id, body, created_at)
SELECT id, 'Alguien conoce buenas experiencias inmersivas para empezar?', '2026-11-03 10:15:00+00'
FROM user_profiles WHERE email = 'elisa@chat.com';