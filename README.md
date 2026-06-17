# DGII - Prueba Técnica

Aplicación web para consultar contribuyentes y sus comprobantes fiscales, mostrando el total del ITBIS reportado.

## Tecnologías utilizadas

### Backend
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server Express
- xUnit
- Serilog & Serilog.Sinks.MSSqlServer

### Frontend
- React
- Vite
- Mantine UI

## Arquitectura

La solución está organizada siguiendo una arquitectura por capas:

- DGII.API
- DGII.Application
- DGII.Domain
- DGII.Infrastructure
- DGII.Tests

## Funcionalidades

- Listado de contribuyentes
- Consulta de comprobantes por RNC/Cédula
- Cálculo del total de ITBIS
- Manejo global de excepciones
- Logging con ILogger
- Tests unitarios
- Persistencia con SQL Server
- Contenerización con Docker

## Requisitos

- .NET 8 SDK
- Node.js 20+
- SQL Server Express
- Docker Desktop

## Configuración de la base de datos

Ejecutar el script:

```sql
scripts/DGII_DB.sql
```

## Ejecutar con Docker

1. Tener Instalado y ejecutándose Docker Desktop.

2. Clonar este repositorio y ubícarte en la raíz del proyecto.

```bash
git clone https://github.com/FabioZX/app-prueba.git
cd DGII
```

2. Ejecutar el siguiente comando en la terminal:

```bash
docker compose up --build -d
```
