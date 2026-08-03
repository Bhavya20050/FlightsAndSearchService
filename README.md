 # welcome to flights service

 # Project Setup
 -Exexute <npm install> on same path as of your root directory of teh downloaded project
 -creatge a ".env" file in the root directory and add the following environment variable 
 - `PORT=3000`
 -Inside the `src/config` folder create a new file `config.json` and then add the follwing piece of json

 .....
 
 {
  "development": {
    "username": "username",
    "password": "password",
    "database": "Flights_Search_DB_DEV", 
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
 .......
 -Once you have aded db config as listed above,go to the src folder from your terminal and execute `npx sequelize db:create`
 and then execute -> npx sequelize db:migrate

 #DB Design
    -Airplane
    -Flight
    -Airport
    -City

    -A flight belong to an airplane, but one airplane belong to many mulitple flights
    -A city has many airports but one airport beling to one city 
    -One airport can have many flights,but a flight belong to one airport