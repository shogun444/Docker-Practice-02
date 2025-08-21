FROM node:22-alpine



WORKDIR /apps

COPY ./package.json ./package.json
COPY ./package-lock.json ./package-lock.json

RUN npm install

COPY . .

RUN npm run build
RUN npx prisma generate

EXPOSE  3000

CMD ["npm" , "run" , "start"]