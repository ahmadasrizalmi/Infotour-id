# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Deployment

Follow these steps to deploy Infotour.id to Cloudflare Pages for the first time.

### Prerequisites

- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) installed and authenticated (`wrangler login`)
- Node.js ≥ 22.12.0

### Step-by-step deploy sequence

1. **Create the D1 database**

   ```sh
   wrangler d1 create infotour-db
   ```

   Copy the `database_id` value from the output.

2. **Update `wrangler.toml`**

   Replace the placeholder `database_id` in `wrangler.toml` with the value from the previous step:

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "infotour-db"
   database_id = "<your-database-id-here>"
   ```

3. **Run database migrations**

   ```sh
   wrangler d1 migrations apply infotour-db --remote
   ```

4. **Build the project**

   ```sh
   npm run build
   ```

5. **Deploy to Cloudflare Pages**

   ```sh
   wrangler pages deploy dist
   ```

### Required secrets

Set the following secrets via Wrangler before the application will function correctly:

```sh
wrangler secret put DEEPSEEK_API_KEY
wrangler secret put EXA_API_KEY
wrangler secret put ADMIN_DEFAULT_USERNAME
wrangler secret put ADMIN_DEFAULT_PASSWORD
```

Each command will prompt you to enter the secret value interactively.
