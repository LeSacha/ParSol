FROM node:22.2.0-alpine3.20 AS build_stage

LABEL maintainer="sacha"

ENV TZ=Europe/Paris

RUN apk --update add --no-cache tzdata \
    && cp /usr/share/zoneinfo/Europe/Paris /etc/localtime \
    && echo "Europe/Paris" > /etc/timezone\
    && apk del tzdata

COPY . ./app 

WORKDIR /app

RUN npm install

RUN npm run build

FROM build_stage AS production_stage

COPY --from=build_stage /app/node_modules ./node_modules
COPY --from=build_stage /app/package.json ./package.json
COPY --from=build_stage /app/build ./build

CMD ["npm", "run", "start:prod"]