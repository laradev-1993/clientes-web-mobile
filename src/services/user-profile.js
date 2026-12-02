import { supabase } from "./supabase";


/**
 * Obtiene el perfil de un usuario desde Supabase a partir de su id.
 * @param {string} id 
 */
export async function getUserProfileById(id){
    const { error, data } = await supabase
    .from('user_profiles')
    .select()
    .eq('id', id);

    if(error){
        console.log('Error al traer el perfil', error);
        throw new Error(error.message);
    }  

    return data [0];
}