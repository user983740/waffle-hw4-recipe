import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';

const Card = ({recipe}: {recipe: Recipe}) => {
  let color = '';
  if (recipe.difficulty === 'Easy') {
    color = 'blue';
  } else if (recipe.difficulty === 'Medium') {
    color = 'orange';
  } else {
    color = 'red';
  }
  return (
    <Link
      to={`/recipe/${recipe.name}`}
      state={{recipe}}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
      }}
    >
      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: 8,
        }}
      >
        <img
          src={recipe.image}
          alt={recipe.name}
          style={{width: '100%', borderRadius: '8px 8px 0 0'}}
        />
        <p
          style={{
            padding: '0 8px',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span style={{textAlign: 'left', fontWeight: 'bold'}}>
            {recipe.name}
          </span>
          <span style={{textAlign: 'right', color: color}}>
            {recipe.difficulty}
          </span>
        </p>
        <ul style={{listStyleType: 'none', padding: '0 8px 8px 8px'}}>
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
    </Link>
  );
};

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

type RecipeResponse = {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
};

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [num_of_recipes, setNum_of_recipes] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let ignore = false;
    fetch('https://dummyjson.com/recipes?limit=10&skip=0')
      .then((res) => res.json())
      .then((data: RecipeResponse) => {
        if (!ignore) {
          setRecipes(data.recipes);
          setNum_of_recipes(data.total);
          setLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div
        style={{
          textAlign: 'center',
        }}
      >
        Loading...
      </div>
    );
  } else {
    return (
      <div>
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

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            margin: '5vh 10vw',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              width: 'fit-content',
              height: 'fit-content',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
              }}
            >
              {recipes.map((recipe) => (
                <Card key={recipe.id} recipe={recipe} />
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <button>버튼</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
