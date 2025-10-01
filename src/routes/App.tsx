import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';

const Card = ({recipe}: {recipe: Recipe}) => {
  let color = '';
  if (recipe.difficulty === 'Easy') color = 'blue';
  else if (recipe.difficulty === 'Medium') color = 'orange';
  else color = 'red';

  return (
    <Link
      to={`/recipe/${recipe.name}`}
      state={{recipe}}
      style={{textDecoration: 'none', color: 'inherit', display: 'block'}}
    >
      <div style={{border: '1px solid #ddd', borderRadius: 8}}>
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
          <span style={{textAlign: 'right', color}}>{recipe.difficulty}</span>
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
                borderRadius: 4,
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

/* ───────── 타입 ───────── */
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

type PaginationProps = {
  total: number; // 전체 아이템 수 (50)
  page: number; // 현재 페이지(1부터 시작)
  perPage: number; // 페이지당 아이템 수(6)
  visibleCount?: number; // 한 번에 보여 줄 페이지 버튼 수(기본 5)
  onChange: (page: number) => void; // 페이지 변경 콜백
};

function Pagination({
  total,
  page,
  perPage,
  visibleCount = 5,
  onChange,
}: PaginationProps) {
  const totalPages = Math.ceil(total / perPage); // 50/6 => 9
  if (totalPages <= 1) return null;

  // 현재 페이지가 속한 "묶음" (0-base)
  const groupIndex = Math.floor((page - 1) / visibleCount);
  const start = groupIndex * visibleCount + 1; // 묶음 시작 페이지
  const end = Math.min(start + visibleCount - 1, totalPages); // 묶음 끝 페이지

  const goGroupPrev = () => onChange(Math.max(1, start - 1));
  const goGroupNext = () => onChange(Math.min(totalPages, end + 1));

  const isFirstGroup = start === 1;
  const isLastGroup = end === totalPages;

  return (
    <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <button
        onClick={goGroupPrev}
        disabled={isFirstGroup}
        style={{
          padding: '6px 10px',
          borderRadius: 6,
          border: '1px solid #ddd',
          background: isFirstGroup ? '#f5f5f5' : 'white',
          cursor: isFirstGroup ? 'not-allowed' : 'pointer',
        }}
      >
        이전
      </button>

      {Array.from({length: end - start + 1}, (_, i) => start + i).map((p) => {
        const active = p === page;
        return (
          <button
            key={p}
            onClick={() => onChange(p)}
            style={{
              padding: '6px 10px',
              borderRadius: 6,
              border: active ? '1px solid #333' : '1px solid #ddd',
              background: active ? '#333' : 'white',
              color: active ? 'white' : 'black',
              fontWeight: active ? 700 : 400,
              cursor: 'pointer',
              minWidth: 36,
            }}
          >
            {p}
          </button>
        );
      })}

      <button
        onClick={goGroupNext}
        disabled={isLastGroup}
        style={{
          padding: '6px 10px',
          borderRadius: 6,
          border: '1px solid #ddd',
          background: isLastGroup ? '#f5f5f5' : 'white',
          cursor: isLastGroup ? 'not-allowed' : 'pointer',
        }}
      >
        다음
      </button>
    </div>
  );
}

function App() {
  const PER_PAGE = 6; // 한 페이지에 6개(3×2)
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [total, setTotal] = useState<number>(0); // 전체 개수(50)
  const [page, setPage] = useState<number>(1); // 현재 페이지(1-base)
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    const skip = (page - 1) * PER_PAGE; // 0, 6, 12, ...
    fetch(`https://dummyjson.com/recipes?limit=${PER_PAGE}&skip=${skip}`)
      .then((res) => res.json())
      .then((data: RecipeResponse) => {
        if (!ignore) {
          setRecipes(data.recipes); // 현재 페이지의 6개(마지막은 2개)
          setTotal(data.total); // 서버가 주는 전체 개수(50)
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [page]);

  if (loading) {
    return <div style={{textAlign: 'center'}}>Loading...</div>;
  }

  return (
    <div>
      <Link to='/' style={{textDecoration: 'none', color: 'inherit'}}>
        <div>
          <p
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              textAlign: 'center',
              marginTop: 15,
            }}
          >
            천개의 레시피
          </p>
          <hr />
        </div>
      </Link>

      <div
        style={{display: 'flex', justifyContent: 'center', margin: '5vh 10vw'}}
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
              gap: 16,
            }}
          >
            {recipes.map((recipe) => (
              <Card key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <div style={{display: 'flex', justifyContent: 'center'}}>
            <Pagination
              total={total}
              page={page}
              perPage={PER_PAGE}
              visibleCount={5}
              onChange={(p) => setPage(p)} // 페이지 변경
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
