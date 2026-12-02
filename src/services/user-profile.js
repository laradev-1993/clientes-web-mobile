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

    return data?.[0];
}

/**
 * Crea un nuevo perfil de usuario en la base de datos de Supabase.
 * 
 * @param {{id: string, email: string}} data recibe un objeto con el id y email (campos obligatorios)
 */
export async function createUserProfile(data){
    const { error } = await supabase
        .from('user_profiles')
        .insert(data);

      
    if(error){
        console.log('Error al crear el perfil del usuario', error);
        throw new Error(error.message);
    }  
  
}