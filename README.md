main change
# CI/CD Practice

Proyecto minimo y funcional para demostrar un ciclo completo de Integracion Continua y Despliegue Continuo usando GitHub Actions, Node.js, Express, Docker Hub y despliegue automatico por SSH.

## Aplicacion

La API expone estos endpoints:

- `GET /health`: estado de la aplicacion.
- `GET /sum?a=2&b=3`: suma dos parametros numericos.
- `GET /info`: metadatos de la aplicacion.
- `GET /metrics`: metricas basicas en texto plano.

## Ejecucion local

```bash
npm ci
npm run lint
npm run test:coverage
npm run build
npm start
```

Con Docker:

```bash
docker compose up --build
```

La aplicacion queda disponible en `http://localhost:3000`.

## Pipeline CI/CD

El workflow principal esta en `.github/workflows/ci-cd.yml` y contiene estos jobs enlazados:

1. `quality`: instala dependencias, ejecuta ESLint y `npm audit`.
2. `tests`: ejecuta prueba estatica de sintaxis y pruebas unitarias con cobertura.
3. `build-release`: prepara `dist/` y genera el artefacto en `release/`.
4. `security-scan`: analiza el artefacto con ClamAV.
5. `docker-images`: construye dos imagenes Docker, una Alpine y otra Debian Bookworm, y las publica en Docker Hub al trabajar sobre `main`.
6. `deploy`: despliega automaticamente en el servidor remoto usando SSH y Docker Compose.
7. `post-deployment`: ejecuta pruebas funcionales y monitorizacion basica contra el servicio desplegado.
8. `notify`: envia correo automatico indicando exito o fallo y el estado de cada job.

## Disparadores

El pipeline se ejecuta con:

- `push`: cambios en `main`, `develop` y `feature/**`.
- `pull_request`: validacion antes de integrar en `main` o `develop`.
- `schedule`: ejecucion periodica semanal por cron.
- `workflow_dispatch`: ejecucion manual con parametros.
- `repository_dispatch`: webhook externo con eventos `external-deploy` o `ci-refresh`.

## Parametros manuales

En `workflow_dispatch` se pueden definir:

- `target_environment`: `production` o `staging`.
- `deploy_enabled`: activa o desactiva el despliegue en ejecuciones manuales.
- `run_security_scan`: activa o desactiva el escaneo ClamAV del artefacto.

## Secretos necesarios

Configuralos en `Settings > Secrets and variables > Actions` del repositorio:

- `DOCKERHUB_USERNAME`: usuario de Docker Hub.
- `DOCKERHUB_TOKEN`: token de acceso de Docker Hub.
- `DEPLOY_HOST`: IP o dominio del servidor.
- `DEPLOY_USER`: usuario SSH del servidor.
- `DEPLOY_SSH_KEY`: clave privada SSH para el despliegue.
- `DEPLOY_PORT`: puerto SSH, normalmente `22`.
- `APP_PORT`: puerto publico de la app, normalmente `3000`.
- `SMTP_SERVER`: servidor SMTP.
- `SMTP_PORT`: puerto SMTP, normalmente `587`.
- `SMTP_USERNAME`: usuario SMTP.
- `SMTP_PASSWORD`: password o token SMTP.
- `MAIL_FROM`: remitente del correo.
- `MAIL_TO`: destinatario de las notificaciones.

## Servidor de despliegue

El servidor remoto debe tener Docker y Docker Compose instalados. El job `deploy` copia `scripts/deploy.sh` y ejecuta el despliegue con la imagen:

```text
<DOCKERHUB_USERNAME>/cicd-practice-alpine:<commit-sha>
```

El script crea o actualiza `~/cicd-practice/docker-compose.yml`, levanta el contenedor y deja configurado el reinicio automatico con `restart: unless-stopped`.

## Imagenes Docker

Se generan dos imagenes del mismo software:

- `Dockerfile.alpine`: `node:20-alpine3.20`.
- `Dockerfile.bookworm`: `node:20-bookworm-slim`.

Ambas incluyen `FROM`, `RUN`, `LABEL`, `ENV`, `COPY`, `VOLUME`, `EXPOSE`, `HEALTHCHECK`, `ENTRYPOINT` y `CMD`.

## Estrategia Git

Flujo recomendado:

- `main`: rama estable, publica imagenes y despliega.
- `develop`: integracion previa.
- `feature/<nombre>`: ramas de trabajo.
- Pull requests hacia `develop` o `main`.
- Commits pequenos y descriptivos, por ejemplo `Add health endpoint`, `Configure Docker images`, `Add deployment smoke tests`.

## Usuarios y revisiones

GitHub gestiona los usuarios desde `Settings > Collaborators and teams`. Para evidenciar roles en la practica:

- `Maintainer`: administra secretos, ramas protegidas y despliegues.
- `Developer`: crea ramas y pull requests.
- `Reviewer`: revisa cambios antes de integrar.

Actualiza `.github/CODEOWNERS` con el usuario o equipo real para solicitar revision automatica.

## Evidencias generadas

El pipeline publica artefactos de GitHub Actions:

- `coverage-report`: informe de cobertura.
- `release-package`: build y paquete release.
- `malware-scan-report`: resultado de ClamAV.
- `deployment-reports`: smoke test y monitorizacion post-despliegue.

