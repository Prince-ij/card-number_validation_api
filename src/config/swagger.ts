import swaggerJSDoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Card Validation API",
      version: "1.0.0",
      description: "API to validate card numbers using Luhn Algorithm",
    },
  },
  apis: ["./src/routes/*.ts"],
});
