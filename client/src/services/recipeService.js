import axios from "axios";

const API_URL = import.meta.env.VITE_RECIPE_API_URL;

const recipeApi = axios.create({
    baseURL : API_URL,
});

/**
 * @param {String}
 * @return {Promise<Array>}
 */
export const searchRecipes = async(query) => {
    try{
        const response = await recipeApi.get(`/search.php?s=${query}`)
        return response.data.meals || [];
    }catch(err){
        console.log("Error fetching recipes: ", error);

        return [];
    }
};


export default recipeApi;