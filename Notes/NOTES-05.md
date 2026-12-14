# Lab 5 — Part 1 (Session 7)

1. Why does `/api/movies/abc` answer 400, and `/api/movies/99` answer 404? What does the difference tell the client?

- `/api/movies/abc`: returns **400 Bad Request** because `abc` is not a valid positive whole-number ID.
- `/api/movies/99`: returns **404 Not Found** because `99` is a valid ID format, but no movie with that ID exists.

The difference tells the client whether the request itself is invalid or whether the requested resource simply does not exist.

2. The home page needs the votes. Why does `TopMovies` call `getVotes()` from `lib/`, and not `fetch("http://localhost:3000/api/votes")`?

`TopMovies` is a Server Component, so it can call the server-side data function `getVotes()` directly. This avoids making an unnecessary HTTP request to the application's own API and avoids hardcoding a URL. Both the page and the API route can reuse the same data layer.

3. In Lab 4, `/movies-client` needed `NEXT_PUBLIC_MOVIES_API_URL`, and the API had to allow its origin (CORS). Why not any more? And what does `curl -i -X POST http://localhost:3000/api/movies` answer, and why?

`/movies-client` now uses a relative URL (`/api/movies`), so the request goes to the same origin as the page. There is no separate API server or cross-origin request, so CORS and `NEXT_PUBLIC_MOVIES_API_URL` are no longer needed.

The POST request returns **405 Method Not Allowed** because the `/api/movies` route only implements a GET handler.