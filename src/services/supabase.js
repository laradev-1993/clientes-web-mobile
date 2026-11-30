// Acá se hace la conexión con Supabase y exporto el objeto de la conexión para usarlo en el resto del progreama

import { createClient } from "@supabase/supabase-js";

//Definir 2 variables para los valores de conexión: URL y la Publishable Key. (se obtienen del dashboard del proyecto en Supabase)
const SUPABASE_URL = "https://eueutlwjgywxolkqmrxx.supabase.co";
const SUPABASE_KEY= "sb_publishable_qa5KOFL0V0NQVftPPOhwqw_miqzeo_8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);