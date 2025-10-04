import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Next.js REST API with JWT & MySQL",
      version: "1.0.0",
      description: "Dokumentasi API dengan Swagger",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [
    "./src/app/api/**/*.ts", // Scan semua file .ts dalam src/app/api
    "./src/app/api/**/*.js", // Scan .js juga jika ada
    "./src/app/api/auth/**/*.ts", // Scan semua file .ts dalam src/app/api/auth
    "./src/app/api/auth/*.ts", // Scan file langsung dalam src/app/api/auth
  ],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
