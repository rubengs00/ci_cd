# Mapa de requisitos

| Requisito | Implementacion |
| --- | --- |
| Herramienta CI/CD | GitHub Actions en `.github/workflows/ci-cd.yml` |
| Software minimo funcional | API Express en `src/` |
| Control de versiones | Flujo `main`, `develop`, `feature/**` documentado |
| Ejecucion automatica por cambios | Trigger `push` |
| Analisis de calidad | `npm run lint` y `npm audit` |
| Build | `npm run build` prepara `dist/` |
| Pruebas estaticas | `npm run test:static` |
| Pruebas unitarias | Jest + Supertest en `test/` |
| Cobertura | `npm run test:coverage`, artefacto `coverage-report` |
| Artefacto release | `npm run package:release`, artefacto `release-package` |
| Dos imagenes Docker | `Dockerfile.alpine` y `Dockerfile.bookworm` |
| Publicacion de imagenes | Job `docker-images` con Docker Hub |
| Despliegue continuo | Job `deploy` con SSH y `scripts/deploy.sh` |
| Pruebas post-despliegue | `npm run smoke` |
| Monitorizacion basica | `npm run monitor` |
| Reportes | Artefactos y correo automatico |
| Ejecucion manual | `workflow_dispatch` |
| Ejecucion cron | `schedule` |
| Trigger adicional | `pull_request` y `repository_dispatch` |
| Jobs enlazados | Uso de `needs` entre jobs |
| Parametros | Inputs de `workflow_dispatch` |
| Notificaciones por correo | Job `notify` |
| Seguridad adicional | Escaneo ClamAV del artefacto |

