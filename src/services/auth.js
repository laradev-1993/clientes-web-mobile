import { supabase } from "./supabase";

// SE encarga de todo lo relacionado a la autenticación


/**
 * 
 * @param {{email: string, password: string}} data
 * @returns {Promise<{id: string, email: string}>}
 */
export async function register({ email, password }){
    const { data, error } = await supabase
        .auth      //<-- Permite crear un usuario con email o tel y una contraseña.
        .signUp({
            email,
            password
        });
    
    if(error){
        console.log("Error al crear tu cuenta ", error);
        throw new Error(error.message);
    }    

    //Supabase ni bien registra también autentica (si no hay que hacer alguna confirmación).
    return {
        id: data.user.id,
        email: data.user.email, 
    }
}