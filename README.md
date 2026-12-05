# app1-inventario

StockPyme - inventario para pymes (front + API Node)

Despliegue: Jenkins (multibranch) en EC2 con Docker. Ramas: main -> develop -> test -> prod (via PR).
Variables de entorno en Jenkins credentials (<app>-test-env / <app>-prod-env). Ver .env.example.
