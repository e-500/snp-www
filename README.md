# Semantic Network Protocol

One-page Italian introduction to the Semantic Network Protocol proposal, served as a static site at [snp.chillsharp.dev](https://snp.chillsharp.dev/).

## Publish with Docker

Point `snp.chillsharp.dev` to the host running Traefik, ensure the external `traefik-net` Docker network exists, then run:

```sh
node scripts/verify-static-site.mjs
docker compose -f docker/docker-compose.yml up -d --build
```

The Compose service attaches to `traefik-net` and publishes HTTPS traffic through the `websecure` entrypoint using the `letsencrypt` certificate resolver.
