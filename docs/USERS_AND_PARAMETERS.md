# Usuarios, parametros y notificaciones

## Usuarios recomendados

Configura estos usuarios o roles en GitHub:

- `Maintainer`: propietario del repositorio, gestiona secretos, entornos y protecciones de rama.
- `Developer`: sube cambios a ramas `feature/**` y crea pull requests.
- `Reviewer`: revisa pull requests y aprueba integraciones.

Para dejar evidencia, actualiza `.github/CODEOWNERS` con los usuarios reales y activa proteccion de rama en `main`.

## Parametros del pipeline

El disparador manual `workflow_dispatch` usa:

- `target_environment`: selecciona `production` o `staging`.
- `deploy_enabled`: permite ejecutar el pipeline sin desplegar en una prueba manual.
- `run_security_scan`: permite activar o desactivar ClamAV en una ejecucion concreta.

## Notificaciones

El job `notify` envia:

- Correo de exito si todos los jobs terminan correctamente o se omiten por condicion controlada.
- Correo de error si algun job falla o se cancela.

El correo de fallo incluye el estado de cada job para justificar rapidamente el motivo del problema.

