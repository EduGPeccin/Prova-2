## Sistema de Voluntariado
Sobre o projeto
Sistema de gerenciamento de voluntários e eventos.


Tecnologias utilizadas

Node.js e Express	
React e Vite	
MySQL/MariaDB	
Prisma ORM	
TypeScript e TSX	
JWT e bcryptjs	
Swagger / OpenAPI	
Jest	
Supertest	
Selenium WebDriver	
Winston	Logs 
ESLint e Prettier	



Instalação e execução
Pré-requisitos
- Node.js.
- npm.
- Servidor MySQL
- Git
- Google Chrome.

1. Backend
Na raiz do projeto:
cd back
npm install
Crie o arquivo .env na pasta back:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=voluntariado
PORT=3000
JWT_SECRET=12345
LOG_LEVEL=info
NODE_ENV=development
DB_PORT=3306
DATABASE_URL="mysql://root:@localhost:3306/voluntariado"
SEED_ADMIN_PASSWORD="senha1234"

2. Banco de dados
Para uma instalação nova, crie um banco vazio no MySQL:
CREATE DATABASE IF NOT EXISTS voluntariado;
Na pasta back, execute:
npx prisma migrate deploy
npx prisma generate
npx prisma db seed

3. Iniciar o backend
npm run dev
API: http://localhost:3000

4. Iniciar o frontend
Em outro terminal, a partir da raiz do projeto:
cd front
npm install
npm run dev
Frontend: http://localhost:5173


Migrations
As migrations permitem versionar a estrutura do banco.
Comando	Finalidade
npx prisma validate	
npx prisma migrate status	
npx prisma migrate dev --name 
npx prisma migrate deploy	
npx prisma generate	



Testes automatizados
Execute os comandos na pasta back:
npm test
npm run test:coverage

npm run test:e2e
