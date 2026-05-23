# Guia breve para el video y defensa

## 1. Estructura del proyecto

Muestra:

- `src/`: codigo Express.
- `test/`: pruebas unitarias.
- `scripts/`: build, release, despliegue, smoke test y monitorizacion.
- `Dockerfile.alpine` y `Dockerfile.bookworm`: dos imagenes con distinto sistema base.
- `.github/workflows/ci-cd.yml`: pipeline completo.

## 2. Fases del pipeline

Explica el flujo:

1. Analisis de calidad con ESLint y `npm audit`.
2. Pruebas estaticas de sintaxis.
3. Pruebas unitarias con cobertura.
4. Preparacion de build para un lenguaje interpretado.
5. Generacion del artefacto release.
6. Escaneo ClamAV.
7. Construccion y publicacion de las dos imagenes Docker.
8. Despliegue automatico por SSH.
9. Pruebas funcionales y monitorizacion post-despliegue.
10. Notificacion por correo.

## 3. Disparadores

Muestra en GitHub Actions:

- Ejecucion por `push`.
- Ejecucion manual con `workflow_dispatch`.
- Programacion `cron`.
- `pull_request`.
- `repository_dispatch` como webhook externo.

## 4. Evidencias recomendadas

Durante el video, abre:

- Un run correcto de GitHub Actions.
- Artefactos generados.
- Repositorios de imagenes en Docker Hub.
- Servidor desplegado respondiendo a `/health`, `/sum` e `/info`.
- Reportes `smoke-report.json` y `monitoring-report.json`.
- Correo de exito o fallo.

## 5. Decisiones tecnicas

Justificacion rapida:

- GitHub Actions porque se integra directamente con GitHub y YAML.
- Node/Express porque permite una app minima pero real.
- Dos Dockerfiles para evidenciar compatibilidad de imagenes.
- ClamAV para cubrir seguridad adicional.
- SSH + Docker Compose por ser simple, reproducible y automatizable.

