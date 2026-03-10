const nextConfig = {
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,POST,PUT,DELETE,OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type,Authorization" },
        ],
      },
    ];
  },
};

// module.exports = nextConfig;
// ```

// ---

// ### `backend/.env.local`
// ```
// MONGODB_URI=mongodb://localhost:27017/task-portal
// JWT_SECRET=super-secret-jwt-key-change-in-production