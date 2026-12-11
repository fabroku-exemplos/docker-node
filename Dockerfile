# Com um Dockerfile na raiz, o Fabroku usa ele em vez de detectar a linguagem.
FROM node:22-alpine
WORKDIR /app
COPY server.js .
# O Fabroku encaminha o tráfego para a porta do EXPOSE.
ENV PORT=5000
EXPOSE 5000
USER node
CMD ["node", "server.js"]
