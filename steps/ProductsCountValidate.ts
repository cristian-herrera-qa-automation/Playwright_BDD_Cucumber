import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";

const { Given, When, Then } = createBdd(test);

// 2. Un paso para loguearse (reutilizable)
Given("me identifico con credenciales válidas", async ({ Home }) => {
  await Home.navigate();
  await Home.login("demo@demo.com", "demo");
});

// 3. Cuando navego (usamos {string} para que sirva para Men, Women, etc.)
When("navego a la sección de {string}", async ({ Home }, seccion) => {
  // Aquí usamos el método que mapeamos antes o el específico
  if (seccion === "Men") {
    await Home.menFashionOffer();
  } else {
    // await Home.navigateToSection(seccion);
  }
});

// 4. Validación de cantidad
Then(
  "debería ver un total de {int} productos listados",
  async ({ Product }, cantidad) => {
    await Product.verifyProductCount(cantidad);
  }
);
