FROM node:22-alpine

WORKDIR /user/src/app

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

EXPOSE 3004

CMD [ "node", "./src/server.js" ]