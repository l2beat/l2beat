These steps rebuild the Tornado Cash app that tornadocash.eth pins and recompute its IPFS hash, `bafybeifmo6ycfkp7ddcno6gfn6b2myawk3arvzu5effwjmzh2o2y7nfzx4`. They follow the DAO's [recipe](https://github.com/tornado-dao/tornado-ipfs-ui/tree/d2aa401746e1b1195ff692a051636b8c5c43d2e5) with two download fixes: Debian packages come from archive.debian.org, and kubo comes from its GitHub release, checked against the published sha512. The app's build steps run without network.

On 21 December 2026 our build of commit `1d258f8ecdbe0c5240207233086a1a81c1cd499b` gave exactly this hash, which covers every file of the app. The npm packages and the proving key are inputs that we did not rebuild.

1. Install Docker with BuildKit, the default since Docker 23. Save this `Dockerfile` in an empty directory:

```dockerfile
# node:20.15.0-bullseye-slim, the base of the DAO recipe
FROM node@sha256:8f6881869150049f8f1228a2f828c3dc1d0a012f136175f02ae46a83c0a1002b

# Debian 11 moved to archive.debian.org
RUN sed -i -e 's|deb.debian.org|archive.debian.org|g' -e '/bullseye-updates/d' /etc/apt/sources.list \
  && apt-get update && apt-get install --yes --no-install-recommends wget git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# kubo v0.29.0 from its GitHub release, checked against the published sha512
WORKDIR /home/root
RUN wget -q https://github.com/ipfs/kubo/releases/download/v0.29.0/kubo_v0.29.0_linux-amd64.tar.gz \
  && echo "2df5191393e0dee5e7a6f301d56a3f9d19041dd4076bb78483af042fed3b107a08968c6853b5b84f3699139b1527556f9c812e6924ea079e8be5909dc77fe65b  kubo_v0.29.0_linux-amd64.tar.gz" | sha512sum -c - \
  && tar -xzf kubo_v0.29.0_linux-amd64.tar.gz && ./kubo/install.sh && rm -rf kubo kubo_v0.29.0_linux-amd64.tar.gz \
  && ipfs init

# the commit that proposal 77 pinned
ENV GIT_REPOSITORY=https://github.com/tornado-dao/classic-ui.git
ENV GIT_COMMIT_HASH=1d258f8ecdbe0c5240207233086a1a81c1cd499b
WORKDIR /app
RUN git init && git remote add origin $GIT_REPOSITORY \
  && git fetch --depth 1 origin $GIT_COMMIT_HASH && git checkout $GIT_COMMIT_HASH

# dependencies are fetched online without install scripts, the build runs offline
RUN yarn install --frozen-lockfile --ignore-scripts
RUN --network=none yarn build:lts
RUN --network=none yarn generate:lts
RUN --network=none ipfs add --cid-version 1 --quieter --only-hash --recursive ./dist > ipfs_hash.txt && cat ipfs_hash.txt
```

2. Build it. This takes about 4 minutes and more than 3 GB of memory:

```bash
docker build --platform linux/amd64 -t tornado-app-rebuild .
docker run --rm --platform linux/amd64 --entrypoint cat tornado-app-rebuild /app/ipfs_hash.txt
```

3. To use the built files, run `docker create --name t tornado-app-rebuild && docker cp t:/app/dist ./dist && docker rm t`.
4. Compare the printed hash with the contenthash of tornadocash.eth in its [ENS records](https://app.ens.domains/tornadocash.eth?tab=records). They must be equal.

