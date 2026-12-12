# LocalBuka Restaurant Discovery

A full-stack restaurant discovery assessment using ASP.NET Core, EF Core/SQLite, React Native with Expo, and TypeScript.

## Repository layout

- `Backend/` - ASP.NET Core API, domain/application/infrastructure layers, and tests
- `Mobile/` - Expo/React Native client
- `Backend/LocalBuka.sln` - Visual Studio solution

## Prerequisites

- .NET 10 SDK
- Node.js 20 or newer and npm
- Expo Go, an emulator, or a web browser

## Run the backend

From the workspace root containing both `Backend/` and `Mobile/`, run:

```powershell
cd Backend
dotnet restore
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$key = [Convert]::ToBase64String($bytes)
dotnet user-secrets set "Jwt:Key" $key --project src/LocalBuka.API/LocalBuka.API.csproj
$rng.Dispose()
Remove-Variable bytes, key, rng
dotnet run --project src/LocalBuka.API/LocalBuka.API.csproj
```

The API targets **.NET 10** and uses **SQLite**, a free local database requiring no separate database server. It listens on the URLs shown by .NET (`http://localhost:49325` and `https://localhost:49324` with the checked-in launch profile). In Development it applies the initial migration and seeds 50 restaurants.

The generated signing key is stored in .NET User Secrets outside the repository. Keep real JWT keys and passwords out of source control; `appsettings.Development.json` and `.env` are ignored by Git. For deployment, provide the backend key using the hosting provider's secret environment configuration (`Jwt__Key`). `EXPO_PUBLIC_API_URL` is public client configuration—do not put secrets in `EXPO_PUBLIC_*` variables.

## Run the mobile app

Open a second terminal at the workspace root (the folder containing both repositories), then run:

```powershell
cd Mobile
npm install
copy .env.example .env
npm start
```

Set `EXPO_PUBLIC_API_URL` to the API URL (the default in `.env.example` matches the checked-in backend launch profile). For Android Emulator, use `http://10.0.2.2:49325` instead of `localhost`. For a physical device, use the computer's LAN IP address and port `49325`.

Use the Expo terminal menu to open Android, iOS, or web.

## API examples

### Search and filter

```bash
curl "http://localhost:49325/api/restaurants?search=jollof&cuisine=Jollof&cuisine=Nigerian&priceTier=2&minRating=4&dietary=Halal&openNow=true&sort=Rating&page=1&pageSize=10"
```

Example response:

```json
{
  "items": [
    {
      "id": 7,
      "name": "Mama Nkechi Jollof House",
      "imageUrl": "https://picsum.photos/seed/buka6/600/400",
      "description": "Serving party jollof with chicken and dodo in Lekki, Lagos.",
      "cuisines": ["Jollof", "Nigerian"],
      "dietaryOptions": ["Halal"],
      "priceTier": 2,
      "rating": 4.4,
      "deliveryTimeMinutes": 26,
      "isOpen": true
    }
  ],
  "page": 1,
  "pageSize": 10,
  "totalCount": 1,
  "hasMore": false
}
```

The list endpoint accepts repeatable `cuisine` values and supports `sort=Rating`, `sort=DeliveryTime`, or `sort=Price`. Page-based pagination was chosen because it is simple to explain and supports stable ordering with an ID tie-breaker.

### Restaurant details

```bash
curl http://localhost:49325/api/restaurants/1
```

### Register and log in

```bash
curl -X POST http://localhost:49325/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Ada Test","email":"ada@example.com","password":"Password123!"}'
```

```bash
curl -X POST http://localhost:49325/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"Password123!"}'
```

The login response contains `token`, `userId`, and `fullName`.

### Submit a review

```bash
curl -X POST http://localhost:49325/api/restaurants/1/reviews \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rating":5,"comment":"Excellent jollof and very fast delivery."}'
```

Invalid filters return HTTP 400, missing restaurants return HTTP 404, and protected review requests without a valid token return HTTP 401.

## Tests

Backend:

```bash
cd Backend
dotnet test tests/LocalBuka.UnitTests/LocalBuka.UnitTests.csproj
dotnet test tests/LocalBuka.IntegrationTests/LocalBuka.IntegrationTests.csproj
```

Mobile:

```bash
cd Mobile
npm run typecheck
npm test
```

The backend tests cover search/filter behavior, pagination, validation, authentication, and review persistence. The mobile test verifies 300 ms debounce behavior.

## Architecture and trade-offs

- Domain entities are isolated from HTTP and persistence concerns.
- Application services define use cases and DTOs.
- Infrastructure owns EF Core queries, SQLite persistence, password hashing, JWT generation, and seeding.
- The API uses controller endpoints and RFC-style problem responses for expected failures.
- The mobile app separates API access, hooks, screens, and reusable components.
- SQLite is appropriate for this assessment; production scale would require a managed relational database and indexed search.
- The implementation uses page-based pagination, a small review page size, and local JWTs to keep the time-boxed solution understandable.
