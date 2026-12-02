
import { supabase } from "./supabase";

/**
 * se obtienen las publicaciones de todos los usuarios.
 *Trae los datos del autor (nombre y email) desde la tabla user_profiles.
 *
 * @returns {Promise<{id: number, body: string, created_at: string, user_profiles: {display_name: string | null, email: string}}[]>}
 * @throws {Error} Si ocurre un error al leer las publicaciones.
 */
export async function getAllPosts(){
    const { data, error } = await supabase
        .from('posts')
        .select('id, body, created_at, user_profiles(display_name, email)')
        .order('created_at', { ascending: false });

    if(error){
        console.log('Error al traer las publicaciones', error);
        throw new Error(error.message);
    }

    return data;
}

/**
 * Crea una nueva publicación.
 *
 * @param {{user_id: string, body: string}} data id del autor y texto de la publicación
 * @throws {Error} Si ocurre un error al crear la publicación.
 */
export async function createPost({ user_id, body }){
    const { error } = await supabase
        .from('posts')
        .insert({
            user_id,
            body,
        });

    if(error){
        console.log('Error al crear la publicación', error);
        throw new Error(error.message);
    }
}

/**
 * Obtiene las publicaciones de un usuario, de la más nueva a la más vieja.
 *
 * 
 * @throws {Error} Si ocurre un error al leer las publicaciones.
 */
export async function getPostsByUserId(userId){
    const { data, error } = await supabase
        .from('posts')
        .select('id, body, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if(error){
        console.log('Error al traer las publicaciones del usuario', error);
        throw new Error(error.message);
    }

    return data;
}