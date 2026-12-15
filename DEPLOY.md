# Deploy the portfolio

Upload the contents of dist to the root of a static website host.

For a Git-based deployment, commit this project and configure the host to run npm ci followed by npm run build. Set the output directory to dist. Use Node 22.12+ or a current Node LTS release supported by Vite.

The site uses hash links and needs no server routing rules or backend. It expects to be served from the root of a domain or subdomain.

The original resume is included in public and dist. It contains the phone number from the supplied PDF.

Run npm ci and npm run dev to work on the source locally.
