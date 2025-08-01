
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  devIndicators: false,
  images: {
    // No remote patterns needed when using local images from the /public folder.
    remotePatterns: [],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  output: 'standalone',
  env: {
    // These are placeholders. Replace them with your actual Firebase credentials.
    // This is the only file you need to edit.
    NEXT_PUBLIC_FIREBASE_API_KEY: "AIzaSyBr-ab-YyVmi-n09mgcgh66wtfCHGVGl50",
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "tpc-sahara-website.firebaseapp.com",
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: "tpc-sahara-website",
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: "tpc-sahara-website.firebasestorage.app",
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: "438729011979",
    NEXT_PUBLIC_FIREBASE_APP_ID: "1:438729011979:web:75a3d36ffbcd264162a80e",
    RESEND_API_KEY: "re_TACyNtrC_6GSV7hCamHUuVXJW2Y9tZZFA",
  },
};

export default nextConfig;
