FROM node:22-slim
WORKDIR /app
COPY . .
ENV DATOS=/datos PORT=3000
EXPOSE 3000
CMD ["node", "--disable-warning=ExperimentalWarning", "servidor.js"]
