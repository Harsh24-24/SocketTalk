# SocketTalk

SocketTalk is a real-time communication app for server channels, direct messages, and audio and video calls. It builds on Issam Seghir’s Discord Clone project with a redesigned interface, a standalone WebSocket server, and in-app DM call invitations.

## Features

- Sign in with Clerk, including Google when configured.
- Create servers and text, audio, and video channels. Invite users by link and manage member roles.
- Send, edit, and delete channel messages and DMs. Load older messages on demand, attach files, and insert emojis.
- Start a DM video call and send an incoming-call prompt to the other participant while they are connected to the app.
- Search channels and members, switch between light and dark themes, and use the app on desktop or mobile.

## How it works

Next.js serves the UI and handles HTTP requests. Prisma reads and writes PostgreSQL. When a message is saved, the API sends a signed request to the standalone Socket.IO server, which pushes an event to connected recipients. The client updates its TanStack Query cache from that event. HTTP loads history and catches up after a reconnect. There is no continuous message polling.

Socket.IO also delivers incoming-call invitations. LiveKit handles the microphone, camera, and screen sharing after participants join. UploadThing stores attachments and server images.

| Area | Technologies |
| --- | --- |
| Application | Next.js App Router and Pages API routes, React, TypeScript |
| UI and state | Tailwind CSS, Radix UI, Lucide, next-themes, Zustand |
| Forms and API data | React Hook Form, Zod, Axios, TanStack Query |
| Data and authentication | PostgreSQL on Neon, Prisma, Clerk |
| Real-time services | Socket.IO, LiveKit, UploadThing |

## Run locally

Use Node.js 22 and pnpm 10.33.0.

```sh
git clone https://github.com/Harsh24-24/SocketTalk.git
cd SocketTalk
pnpm install --frozen-lockfile
cp .env.example .env
```

Fill in the placeholders in `.env` before starting the app.

| Environment variable | Value |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Keys from your Clerk application |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Keep the example paths `/sign-in` and `/sign-up` for local development |
| `DATABASE_URL` | PostgreSQL connection URL from Neon or your local database |
| `UPLOADTHING_TOKEN` | UploadThing v7 token |
| `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` | Keys from your LiveKit project |
| `NEXT_PUBLIC_LIVEKIT_URL` | WebSocket project URL from that same LiveKit project |

Keep `.env` private. Apply the existing migrations and generate Prisma Client.

```sh
pnpm exec prisma migrate deploy
pnpm exec prisma generate
```

Start the web app and the socket server in separate terminals from the project directory.

```sh
pnpm dev
```

```sh
pnpm dev:socket
```

Open [http://localhost:3000](http://localhost:3000). The local WebSocket server listens on `127.0.0.1:8000`. If you change the web origin or socket port, configure `SOCKET_APP_ORIGINS`, `SOCKET_PORT`, and `NEXT_PUBLIC_SOCKET_URL` accordingly.

## Project layout

- `src/app` contains pages, layouts, and App Router API handlers.
- `src/pages/api/socket` contains the HTTP endpoints for writing channel messages and DMs.
- `src/components`, `src/contexts`, and `src/hooks` contain the UI, providers, and chat behavior.
- `socket-server.cjs` runs the standalone WebSocket service.
- `prisma` contains the database schema and migrations.

Run `pnpm exec tsc --noEmit` for a type check or `pnpm build` for a production build.
