module.exports = {
    HOST: "ep-spring-forest-adcncbis-pooler.c-2.us-east-1.aws.neon.tech",
    USER : "neondb_owner",
    PASSWORD: "npg_weZzXHKOol68",
    DB: "neondb",
    dialect: "postgres",
    pool: {
        max : 5,
        min : 0,
        acquire: 30000,
        idle: 10000
    }
};