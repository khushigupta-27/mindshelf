# mindshelf

Tasks, lists and notes on one connected shelf.

**Status:** early development. See the [changelog](CHANGELOG.md).

## Built with

MongoDB Atlas, Express, React (Vite, Tailwind CSS) and Node.js, deployed on Vercel.

## Run it on your computer

You need Node 22.22 or newer and a MongoDB database (Atlas has a free plan).

```bash
git clone https://github.com/YOUR-USERNAME/mindshelf.git
cd mindshelf
npm install
cp server/.env.example server/.env   # then fill it in
npm run dev
```

Open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the website and the API |
| `npm run lint` | Checks code style |
| `npm test` | Runs the server tests |
| `npm run build` | Builds the website |

## Folders

- `client/` is the React website
- `server/` is the Express API
- `api/` lets Vercel run the Express API

## Contributing

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)