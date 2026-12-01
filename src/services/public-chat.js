import { supabase } from "./supabase";

/**
 * Mandar mensajes del chat público
 * @param {{email: string, body: string}} data 
 */
export async function sendPublicChatMessages({ email, body }){

    const { error } = await supabase 
                .from('public_chat_messages')
                .insert({
                    email,
                    body,
                });   
                
            if(error){
                console.error('Error. No se pudo enviar el nuevo mensaje del chat', error);
                throw new Error(error.message); //Se lo captura con un try catch en el componente.
            }    
}


/**
 * Obtener los últimos mensajes del chat
 * @returns {Promise<{id: number, email: string, body: string, created_at: string}[]>}
 */
export async function getLastPublicChatMessages(){
     //acá se leen los mensajes de la tabla de supabase
        const { data, error } = await supabase
                    .from('public_chat_messages')
                    .select();

            if(error){
            console.log('Error al traer los mensajes del chat', error);
             throw new Error(error.message);
        } 
    return data; //brindar datos para que el componente lo pueda usar
}

/**
 * Suscribirse para obtener los nuevos mensajes
 * @param {({id: number, email: string, body: string, created_at: string}) => void} callback 
 */

export function subscribeToNewPublicChatMessages(callback){    // se pasa como parámetro una función callback

    // Para RECIBIR los nuevos mensajes en tiempo real        
       const chatChannel = supabase.channel('public_chat');    

       chatChannel.on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'public_chat_messages',
            },
            payload => {
                callback(payload.new);  // --> se ejecuta la función callback que recibimos y se le pasa el mensaje.
            }
       );

       //suscribirse al canal para recibir los mensajes
       chatChannel.subscribe();  // --> sin el subscribe NO funciona.

}