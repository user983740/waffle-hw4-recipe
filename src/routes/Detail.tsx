import {useEffect, useState} from 'react';
import {useLocation, useParams, Link} from 'react-router-dom';

type Recipe = {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
};

type LocationState = {recipe?: Recipe; color?: string};

const Detail = () => {
  const {name} = useParams<{name: string}>();
  const location = useLocation();
  const state = location.state as LocationState;
  const [recipe, setRecipe] = useState<Recipe | null>(state?.recipe || null);
  const [loading, setLoading] = useState<boolean>(!state?.recipe);

  useEffect(() => {
    if (!recipe) {
      let ignore = false;
      fetch(`https://dummyjson.com/recipes/${name}`)
        .then((res) => res.json())
        .then((data: Recipe) => {
          if (!ignore) {
            setRecipe(data);
            setLoading(false);
          }
        });
      return () => {
        ignore = true;
      };
    }
  }, [name, recipe]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  let color = '';
  if (recipe.difficulty === 'Easy') {
    color = 'blue';
  } else if (recipe.difficulty === 'Medium') {
    color = 'orange';
  } else {
    color = 'red';
  }

  return (
    <div>
      <Link to='/' style={{textDecoration: 'none', color: 'inherit'}}>
        <div>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              textAlign: 'center',
              marginTop: '15px',
            }}
          >
            천개의 레시피
          </p>
          <hr />
        </div>
      </Link>

      <div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '20px',
            gap: '60px',
          }}
        >
          <img
            src={recipe.image}
            alt={recipe.name}
            style={{width: '20%', borderRadius: '8px'}}
          />
          <div>
            <p>
              <span style={{fontSize: '24px', fontWeight: 'bold'}}>
                {recipe.name}
              </span>
              <span style={{color: color, marginLeft: '50px'}}>
                {recipe.difficulty}
              </span>
            </p>
            <p style={{fontSize: '12px'}}>
              Total Cooking Time:{' '}
              {recipe.prepTimeMinutes + recipe.cookTimeMinutes}min
            </p>
            <p style={{fontSize: '12px'}}>
              Preparation Time: {recipe.prepTimeMinutes} min
            </p>
            <p style={{fontSize: '12px'}}>
              Cooking Time: {recipe.cookTimeMinutes} min
            </p>
            <ul
              style={{
                listStyleType: 'none',
                padding: '0 0 8px 8px',
                justifyContent: 'left',
              }}
            >
              {recipe.tags.map((tag) => (
                <li
                  key={tag}
                  style={{
                    display: 'inline-block',
                    margin: '4px 8px',
                    padding: '4px 8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                  }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          margin: '5vh 15vw 0 15vw',
          backgroundColor: '#ddddddff',
        }}
      >
        <h2> Ingredients</h2>
        <p>{recipe.ingredients.join(', ')}</p>
      </div>
      <div
        style={{
          margin: '5vh 15vw 0 15vw',
        }}
      >
        <h2>Recipe</h2>
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index} style={{marginBottom: '10px'}}>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div
        style={{
          margin: '5vh 15vw 10vh 15vw',
        }}
      >
        <h2>Information</h2>
        <ol>
          <li>Servings: {recipe.servings}</li>
          <li>Cuisine: {recipe.cuisine}</li>
          <li>Calories per Serving: {recipe.caloriesPerServing}</li>
          <li>
            Rating: {recipe.rating} ({recipe.reviewCount} reviews)
          </li>
          <li>Meal Type: {recipe.mealType.join(', ')}</li>
        </ol>
      </div>
    </div>
  );
};

export default Detail;
