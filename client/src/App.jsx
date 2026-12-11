import { useEffect } from 'react';
import { searchRecipes } from './services/recipeService';

function App(){

  useEffect(() => {
    const fetchInitailRecipes = async () => {
      console.log('Fetching initial Data...');
      
      const recipes = await searchRecipes('pasta');

      console.log('Fetched Recipe:', recipes);
    }

    fetchInitailRecipes();
  }, []);
  return(
    <div>
      <h1>Recipe Finder</h1>
      <p>Open the developer console to see the fetched recipe data!</p>
    </div>
  )
}

export default App;
