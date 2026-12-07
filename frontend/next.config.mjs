/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output enables clean tarball deploys to Hetzner
  output: 'standalone',
  // Mounted under https://excellegacyrealtygroup.site/legacyleads via the nginx
  // /legacyleads -> :3215 block. WITHOUT basePath this app emitted root-absolute
  // /_next/static asset URLs and root Link targets, which the MAIN app then 404'd
  // — the mount served an unstyled, non-hydrated shell for 34 days without any
  // smoke noticing (caught 2026-12-06 by the sitemap instance sweep). basePath is
  // the proven fleet pattern (contentplanner v0.67.30); NEXTAUTH_URL in
  // deploy/deploy-legacyleads.sh already assumes this path.
  basePath: '/legacyleads',
};

export default nextConfig;
