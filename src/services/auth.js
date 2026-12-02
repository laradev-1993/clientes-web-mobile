import { supabase } from "./supabase";
import { createUserProfile, getUserProfileById } from "./user-profile";

// SE encarga de todo lo relacionado a la autenticación

// Datos del usuario autenticado - local en el servicio
let userData = {  //subject em el observer de autenticación
    id: null,
    email: null,
    display_name: null,
    bio: null,
}
 
let observers = [];

supabase.auth.onAuthStateChange((event, session) => {
            
            if(session !== null){
                   userData = {
                    id: session.user.id,
                    email: session.user.email,
                }

    // Cuando el usuario está autenticado queda cargando los datos del perfil
         getUserProfileById(userData.id)
                    .then(profile => {
                        
                        if(!profile) return;

                        userData = {
                            ...userData, //además de los datos que ya tiene, agregar los del perfil
                            display_name: profile.display_name,
                            bio: profile.bio,
                        }

                        notifyAll(); // se notifdica a los observers
                    });           
            }else{
                 userData = {  //dejar vacios los datos del usuario autenticado
                    id: null,
                    email: null,
                    display_name: null,
                    bio: null,
                 }
            }
       notifyAll();     
});    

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

//Se crea el perfil del uruario
    await createUserProfile({
        id: data.user.id,
        email,
    });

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

/**
 * Cierra la sesión activa del usuario actual utilizando el cliente de autenticación de Supabase.
 */
export async function logout(){
    const { error } = await supabase
        .auth
        .signOut();

    if(error){
        console.log("Error al cerrar sesión ", error);
        throw new Error(error.message);
    }      
    
}

//funcionalidades para el patrón observer
//metodos para ofrecer la suscripción y caparcidad de notificar usuarios

/**
 * Sirve para guardar el observer (registrarlo)
 * y notificar la data actual del usuario
 * 
 * @param {() => {}} callback el observer a suscribir
 */
export function subscribeToAuthStateChange(callback){
    observers.push(callback);

    notify(callback);
}

/**
 * Notifica a un observador enviándole una copia superficial de los datos del usuario.
 * 
 * @param {() => {}} callback el observer a notificar
 */
function notify(callback){
    callback({...userData}) //llamar a callback y pasarle una copia de userData 
}

/**
 * Notiifcar a todos los observers 
 * enviándoles una copia de los datos actuales del usuario.
 */
function notifyAll(){
    observers.forEach(notify);
}