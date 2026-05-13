# AGENTS.md — node-clean-arch

## Build / Lint / Test Commands

```bash
# Run dev server (nodemon with hot-reload)
npm run dev

# Prisma schema migrations
npm run execute-prisma-migration

# Migrate (direct npx)
npx prisma migrate dev --schema=./src/infrastructure/persistence/schema.prisma

# Prisma Studio (DB GUI)
npx prisma studio --schema=./src/infrastructure/persistence/schema.prisma

# Generate Prisma client after schema changes
npx prisma generate --schema=./src/infrastructure/persistence/schema.prisma
```

**Note:** No ESLint or Prettier configurations exist. No `tsconfig.json` — all source is plain `.js` with JSDoc types. Additional deps: `jsonwebtoken` (^9.0.3) and `bcrypt` (^6.0.0).

---

## Project Architecture (Clean Architecture)

```
src/
├── app/                  # Presentation layer (Express routes, controllers, middleware)
│   ├── controllers/      # userController.js, authController.js
│   └── middlewares/       # error.handler.js, schemaValidatorMiddleware.js, auth.middleware.js
├── application/          # Use cases (commands & queries)
│   ├── user/
│   │   ├── commands/create/   # { handler, validator } pair
│   │   ├── queries/all/       # { handler, validator } pair
│   │   └── common/            # UserDto
│   └── auth/
│       ├── index.js           # aggregates commands
│       ├── common/            # AuthDto
│       └── commands/
│           ├── signin/        # { handler, validator }
│           ├── signout/       # { handler, validator }
│           └── token/         # { handler, validator }
├── domain/               # Enterprise business rules
│   ├── entities/         # User, Auth
│   ├── exceptions/       # ErrorUser, ErrorAuth (factory functions)
│   ├── repositories/     # iUserRepository, iAuthRepository (interfaces)
│   └── valueObjects/     # Address, PhoneNumber, UserId, AuthId, Password, IpAddress
├── infrastructure/       # External concerns (DB, frameworks, services)
│   ├── services/          # passwordHasher.js, tokenService.js
│   └── persistence/
│       ├── applicationDbContext.js   # PrismaClient singleton
│       ├── schema.prisma             # User + Auth models
│       └── repositories/            # UserRepository, AuthRepository
└── shared/               # Cross-cutting concerns
    ├── exceptions/       # ErrorHandler base class (extends Error)
    ├── handlers/         # asyncHandler wrapper
    └── utils/            # formatValidatorErrors utility
```

---

## Code Style Guidelines

### Module System & Imports
- ESM throughout (`"type": "module"` in package.json). Always use `import`/`export`.
- File extensions **required** on all relative imports (e.g., `"../../foo.js"` not `"../../foo"`).
- Group and **comment imports by layer**, in this order:

```js
//  APPLICATION
import { AuthDto } from "../../../application/auth/common/index.js";

//  INFRASTRUCTURE
import { authRepository } from "../../../infrastructure/persistence/repositories/index.js";
import tokenService from "../../../infrastructure/services/tokenService.js";

//  DOMAIN
import ErrorAuth from "../../../domain/exceptions/errorsAuth.js";
import IUserId from "../../../domain/valueObjects/userId.js";
```

When a layer is not used, omit the section comment. Order consistently: APPLICATION, INFRASTRUCTURE, DOMAIN.

### Exports
- **`export default`** for single-purpose modules (handlers, validators, singleton instances, services).
- **Named `export`** for aggregators (`index.js` files), interfaces, and entity classes.

### Formatting
- No automatic formatter configured. Follow existing style: 2-space indentation, semicolons, trailing commas in multiline objects/arrays.
- One blank line between import groups and code. One blank line between sections.

### Naming Conventions
| Thing | Convention | Example |
|---|---|---|
| Files/directories | `camelCase` | `userController.js` |
| Classes & interfaces | `PascalCase` | `UserRepository`, `ErrorHandler` |
| Interfaces | Prefixed with lowercase `i` | `iUserRepository` |
| Functions/variables | `camelCase` | `asyncHandler`, `bodyValidator` |
| Async methods | Suffixed with `Async` | `GetAllAsync`, `AddAsync` |
| DTOs | `PascalCase` suffixed `Dto` | `UserDto`, `AuthDto` |
| Commands dirs | Lowercase action verb | `signin/`, `signout/`, `token/` |
| Services | `camelCase` | `passwordHasher`, `tokenService` |

### Types & JSDoc
- All source is **plain JavaScript** — never write `.ts` files in `src/`.
- Use **JSDoc annotations** for type safety: `@param`, `@returns`, `@typedef`, `@property`, `@class`, `@interface`, `@implements`.
- JSDoc types reference `import('express')` for framework types.
- The Prisma config (`prisma.config.ts`) is the only `.ts` file — do not add more.

### Classes & Objects
- Class fields declared at the top of the class body, **not** inside the constructor.
- **Native `#` private fields** for truly private state.
- Getters (e.g., `get Value()`) for read-only access to private fields.
- Interfaces are classes with empty method bodies and `@interface` JSDoc tag.

### Infrastructure Services
- Domain-agnostic wrappers for external libraries live in `src/infrastructure/services/`.
- **`passwordHasher`** — wraps `bcrypt`: `HashPassword(plain)` and `ComparePassword(plain, hash)`.
- **`tokenService`** — wraps `jsonwebtoken`: `GenerateToken({ name, id })` and `DecryptToken(token)`.
- Each is a singleton class default-exported, injected via import in handlers.

### Error Handling
- **Always** wrap handler functions with the `asyncHandler` utility (catches async errors and forwards via `next(error)`).
- Domain validation: return `null` from value object factory methods (`Create(...)`), then throw domain exceptions:

```js
const address = Address.Create(body?.Country, body?.State, body?.Street, body?.Zipcode);
if (address == null) {
    throw ErrorUser.AddressWithBadFormat();
}
```

- Custom `ErrorHandler` class (extends `Error`) carries `code`, `msgServer`, `msgError`, `msgSchemaErrors`.
- Domain exceptions live in `src/domain/exceptions/` as factory singleton classes.
- Auth errors: `ErrorAuth.AuthRegisterNotFound()` (401), `ErrorAuth.PasswordNotMatch()` (401), `ErrorAuth.TokenInvalid()` (401).
- The Express error middleware (`src/app/middlewares/error.handler.js`) catches all unhandled errors.

### Validation
- Use `express-validator`: `checkSchema` for body, `header()` for Authorization header, `query()` for query params.
- Validator files are co-located with their handler in the same command folder.
- Each command folder has an `index.js` that exports `{validator, handler}`.
- The `schemaValidatorMiddleware` runs after the validator to format errors via `formatValidatorErrors`.

### HTTP Conventions
- `200` for successful GET responses and auth operations (signin, signout, token refresh).
- `201` for creation (`POST /user`).
- `401` for authentication failures (auth register not found, password mismatch).
- `409` for validation/conflict errors.
- Response body: plain object or array; creation returns `{ message: "Success creation" }`; auth returns `{ token }`.

