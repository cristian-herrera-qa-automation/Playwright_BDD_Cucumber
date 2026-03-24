# Usamos la imagen oficial de Playwright que ya tiene los navegadores
FROM mcr.microsoft.com/playwright:v1.58.2-jammy

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código del proyecto
COPY . .

# Comando por defecto: generar los tests de BDD y ejecutarlos
CMD ["sh", "-c", "npx bddgen && npx playwright test"]