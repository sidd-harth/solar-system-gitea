# FROM node:18-alpine3.17

# WORKDIR /usr/app

# COPY package*.json /usr/app/

# # Install exact production versions from package-lock.json and remove npm CLI to eliminate bundled tar/cross-spawn CVEs
# RUN npm ci --omit=dev && npm cache clean --force

# COPY . .

# ENV MONGO_URI=uriPlaceholder
# ENV MONGO_USERNAME=usernamePlaceholder
# ENV MONGO_PASSWORD=passwordPlaceholder

# EXPOSE 3001

# CMD [ "npm", "start" ]

FROM node:22-alpine

WORKDIR /usr/app

COPY package*.json /usr/app/

# Install exact production versions from package-lock.json and remove npm CLI to eliminate bundled tar/cross-spawn CVEs
RUN npm ci --omit=dev && npm cache clean --force

COPY . .

ENV MONGO_URI=uriPlaceholder
ENV MONGO_USERNAME=usernamePlaceholder
ENV MONGO_PASSWORD=passwordPlaceholder

EXPOSE 3001
CMD ["node", "app.js"]
