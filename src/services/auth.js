import { supabase } from "./supabase";

// SE encarga de todo lo relacionado a la autenticación


/**
 *  Registra un nuevo usuario en Supabase usando correo y contraseña.
 * 
 * @param {{email: string, password: string}} data
 * @returns {Promise<{id: string, email: string}>}
 * @throws {Error} Si ocurre un error al crear la cuenta en Supabase.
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

/**
 * Inicia sesión de un usuario en Supabase usando correo y contraseña.
 * 
 * @param {{email: string, password: string}} data
 * @returns {Promise<{id: string, email: string}>}
 * @throws {Error} Si ocurre un error al iniciar sesión.
 */
export async function login({ email, password }){
    const {data, error} = await supabase
        .auth
        .signInWithPassword({
                email,
                password,
        });
      
    if(error){
        console.log("Error al iniciar sesión ", error);
        throw new Error(error.message);
    }      

    console.log("el usuario ya está autenticado.")
 
    return {
        id: data.user.id,
        email: data.user.email, 
    }
}

export async function logout(){
    const { error } = await supabase
        .auth
        .signOut();

    if(error){
        console.log("Error al cerrar sesión ", error);
        throw new Error(error.message);
    }      
    
}