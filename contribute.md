## MANUAL INSTALLATION

 * Clone the repo
 * Install the dependencies 
   - Run npm install
 * Add the database url in the .env file
 * Run npx prisma migrate dev --name init
 * Run npx prisma generate
 * Run npx prisma db push
 * Start the Database
  - (using docker) 
     ~ docker run -p 5432:5432 -d -e POSTGRES_PASSWORD=MYSECRETPASSWORD postgres 
 * Run npm run dev

 ## DOCKER INSTALLTION

 * Start Docker 
 * Create a Network
   -  docker network create old
 * Run Postgres using docker and connect it to the network
   - docker run -p 5432:5432 --name postgres -d -e POSTGRES_PASSWORD=MYSECRETPASSWORD --network old  postgres
 * Build the Docker file also add --network=host flag.
   - docker build --network=host -t onestep .
 * After the build is done start the docker image and add an environment with correct db url plus connect it to the network
   - docker run -p 3000:3000 --network old -e DATABASE_URL=postgresql://postgres:MYSECRETPASSWORD@postgres:5432/postgres onestep

 ## DOCKER COMPOSE

  * Run docker-compose up