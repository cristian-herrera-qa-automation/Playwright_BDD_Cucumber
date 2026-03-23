import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";
const { Given } = createBdd(test);

Given("Inicio sesion con credenciales validas.", async ({ Home }) => {
  // Usamos las variables de entorno
  const email = process.env.USER_EMAIL || "";
  const password = process.env.USER_PASSWORD || "";

  await Home.navigate(); // Aquí también podrías usar process.env.BASE_URL dentro del POM
  await Home.login(email, password);
});
