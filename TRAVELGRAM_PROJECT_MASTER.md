# Travelgram - Documento Maestro de Proyecto

Version: 0.1  
Fecha: 2026-05-17  
Estado: Documento base para definicion de MVP y arranque de desarrollo

## 1. Vision general

Travelgram es una plataforma digital que conecta fans, superinfluencers, marcas y aerolineas mediante un sistema de recompensas basado en millas de vuelo.

La idea principal es sencilla: un usuario normal puede ganar millas al interactuar con contenidos y campanas publicadas por influencers integrados en Travelgram. Por ejemplo, si una artista como Shakira publica un video asociado a una campana, sus fans pueden recibir millas por acciones verificadas como dar like, comentar, compartir o participar en un reto. El influencer tambien puede activar promociones especiales de 10, 100 o mas millas para incentivar acciones concretas, como apoyar el lanzamiento de un concierto, visitar un destino, consumir una marca asociada o participar en una experiencia.

Travelgram combina tres mundos:

- Creator economy: monetizacion y activacion de audiencias de creadores.
- Social travel: descubrimiento de viajes, conciertos, eventos y destinos a traves de contenido social.
- Loyalty: recompensas tipo millas, puntos o creditos canjeables.

La propuesta de valor se resume como:

> Instagram + programa de fidelizacion + marketplace de experiencias de viaje.

## 2. Problema y oportunidad

### 2.1 Problema para usuarios

Los fans interactuan diariamente con publicaciones de artistas, influencers y marcas, pero normalmente no reciben ningun beneficio tangible por esa participacion. Su engagement crea valor para plataformas, anunciantes e influencers, pero no vuelve al usuario en forma de recompensa util.

### 2.2 Problema para influencers

Los grandes influencers tienen audiencias enormes, pero necesitan nuevas formas de:

- Activar a sus fans.
- Medir participacion real.
- Crear campanas con marcas o destinos.
- Ofrecer beneficios directos sin depender solo de publicidad tradicional.
- Diferenciar publicaciones normales de promociones de alto valor.

### 2.3 Problema para aerolineas y partners

Las aerolineas, destinos turisticos, promotores de conciertos y marcas necesitan llegar a publico joven y socialmente activo. Los programas de fidelizacion tradicionales son potentes, pero suelen ser poco atractivos para usuarios que todavia no viajan de forma frecuente.

Travelgram puede actuar como una puerta de entrada a nuevos viajeros, convirtiendo acciones sociales verificadas en incentivos de viaje.

## 3. Actores principales

### 3.1 Free user / fan

Usuario normal que entra en Travelgram para seguir influencers, descubrir campanas y ganar millas.

Funciones esperadas:

- Registro y login.
- Seleccion de intereses.
- Seguimiento de influencers.
- Interaccion con publicaciones.
- Participacion en retos.
- Consulta de saldo de millas.
- Canje de recompensas cuando esten disponibles.

### 3.2 Superinfluencer / embajador

Creador, artista, deportista, celebrity o influencer con capacidad de activar grandes audiencias.

Funciones esperadas:

- Verificacion de perfil.
- Dashboard de campanas.
- Publicacion de contenidos con recompensa.
- Creacion de retos.
- Asignacion de pools de millas.
- Analitica de participacion.
- Ranking de fans activos.

### 3.3 Sponsor / marca

Empresa que financia campanas o aporta recompensas.

Ejemplos:

- Aerolineas.
- Marcas de consumo.
- Promotores de conciertos.
- Hoteles.
- Restaurantes.
- Destinos turisticos.
- Agencias de viaje.

Funciones esperadas:

- Cargar presupuesto de campana.
- Definir recompensa.
- Medir resultados.
- Acceder a informes agregados.

### 3.4 Aerolinea partner

Partner estrategico que permite convertir millas internas Travelgram en beneficios reales.

En fases tempranas puede operar mediante:

- Codigos promocionales.
- Vouchers.
- Millas internas equivalentes.
- Campanas limitadas por pais, ruta o evento.

En fases avanzadas puede integrarse mediante:

- API propia de fidelizacion.
- NDC.
- GDS o agregadores.
- Conciliacion periodica de millas.

### 3.5 Admin Travelgram

Equipo interno que gestiona usuarios, influencers, sponsors, campanas, millas, fraude, soporte y reporting.

## 4. Propuesta de valor

### Para fans

- Ganar millas por participar en campanas de influencers.
- Acceder a promociones especiales.
- Convertir engagement social en beneficios de viaje.
- Participar en experiencias relacionadas con conciertos, destinos y eventos.

### Para influencers

- Monetizar y activar audiencia.
- Crear campanas con recompensas tangibles.
- Aumentar engagement real.
- Ofrecer beneficios diferenciales a sus fans.
- Obtener datos de participacion.

### Para aerolineas y sponsors

- Acceder a audiencias jovenes y segmentadas.
- Generar fidelizacion temprana.
- Medir engagement y conversion.
- Activar rutas, destinos, eventos o marcas concretas.
- Obtener analitica agregada sobre preferencias de viaje.

### Para Travelgram

- Plataforma intermediaria entre creadores, fans y partners.
- Monetizacion por suscripcion, fee de campana, venta de analitica y acuerdos B2B.
- Posibilidad de escalar hacia marketplace de experiencias.

## 5. Modelo de millas y recompensas

### 5.1 Principio recomendado

El MVP no debe prometer millas ilimitadas por cada like sin control economico. La recomendacion es usar un modelo de pool cerrado por campana.

Ejemplo:

- Un sponsor carga 100.000 millas para una campana.
- El influencer define acciones recompensadas.
- Cada accion tiene un coste en millas.
- El sistema reparte millas hasta agotar el pool.
- Todo queda registrado en un ledger interno.

Este modelo permite controlar:

- Coste economico.
- Fraude.
- Promesas legales.
- Conciliacion con partners.
- Escalabilidad.

### 5.2 Ejemplos de recompensas

- Like verificado: 1 milla.
- Comentario valido: 3 millas.
- Compartir contenido: 5 millas.
- Participar en reto: 10 a 100 millas.
- Comprar entrada o registrar asistencia: recompensa especial.
- Subir contenido validado desde destino o evento: recompensa premium.

### 5.3 Tipos de recompensa

Para el MVP:

- Millas internas Travelgram.
- Codigos promocionales.
- Vouchers.
- Beneficios simbolicos o rankings.

Para fases posteriores:

- Millas reales de aerolinea.
- Upgrades.
- Experiencias.
- Entradas a conciertos.
- Hoteles.
- Tours.
- Marketplace de viajes.

### 5.4 Ledger interno

Cada movimiento de millas debe registrarse como una transaccion inmutable en backend.

Campos minimos:

- transaction_id
- user_id
- campaign_id
- influencer_id
- sponsor_id
- action_type
- miles_amount
- status
- created_at
- source_event_id
- fraud_score

Estados recomendados:

- pending
- approved
- rejected
- reversed
- redeemed

## 6. MVP recomendado

### 6.1 Objetivo del MVP

Validar si Travelgram puede generar participacion real y si el modelo de recompensas resulta atractivo para fans, influencers y sponsors.

El MVP debe demostrar:

- Que los fans entienden el valor de ganar millas.
- Que los influencers pueden lanzar campanas sin friccion.
- Que el sistema registra acciones y reparte recompensas de forma controlada.
- Que sponsors o aerolineas ven valor en financiar campanas.

### 6.2 Alcance del MVP

El MVP debe incluir:

- Registro/login de usuarios.
- Perfil de fan.
- Perfil de influencer verificado manualmente.
- Feed de publicaciones/campanas internas.
- Like, comentario y participacion en reto dentro de Travelgram.
- Campanas con pool de millas.
- Wallet interna de millas.
- Historial de transacciones.
- Panel de influencer.
- Panel admin.
- Reporting basico por campana.
- Integracion inicial con Instagram limitada a perfiles autorizados o enlaces de contenido.

### 6.3 Fuera de alcance para MVP

No incluir inicialmente:

- Blockchain obligatorio.
- Token publico negociable.
- Marketplace completo.
- Canje real automatizado con todas las aerolineas.
- Integracion NDC completa.
- IA antifraude avanzada.
- Soporte para todas las redes sociales.
- Sistema complejo de pagos recurrentes para todos los tipos de influencer.

Estos puntos pueden ser fases posteriores.

## 7. Flujos principales de usuario

### 7.1 Onboarding fan

1. Usuario abre Travelgram.
2. Se registra con Google, Apple o email.
3. Selecciona pais, intereses y destinos favoritos.
4. El sistema recomienda influencers y campanas.
5. Usuario accede al feed principal.

### 7.2 Participacion en campana

1. Usuario ve una publicacion con recompensa.
2. El sistema muestra accion requerida y millas disponibles.
3. Usuario realiza la accion: like, comentario, compartir o reto.
4. Backend valida la accion.
5. Se crea una transaccion pending.
6. Si la accion es valida, pasa a approved.
7. La wallet del usuario aumenta.
8. El usuario recibe notificacion.

### 7.3 Creacion de campana por influencer

1. Influencer entra en su dashboard.
2. Crea una publicacion o reto.
3. Selecciona sponsor o pool de millas disponible.
4. Define acciones recompensadas.
5. Define limite de usuarios, fechas y presupuesto.
6. Publica campana.
7. Consulta resultados en tiempo real.

### 7.4 Carga de millas por sponsor

1. Sponsor o admin crea una campana.
2. Se define presupuesto total.
3. Se asigna pool de millas.
4. Se vincula a influencer o grupo de influencers.
5. Admin aprueba y activa la campana.

### 7.5 Canje

Para MVP, el canje puede ser manual o semiautomatico:

1. Usuario solicita canje.
2. Backend verifica saldo.
3. Admin revisa solicitud.
4. Se emite voucher, codigo o beneficio.
5. Se descuenta saldo en ledger.

En fases avanzadas, el canje se automatizara mediante partner API.

## 8. Integracion con Instagram

### 8.1 Riesgo principal

La integracion con Instagram es critica. No debe asumirse que Travelgram puede leer libremente likes, seguidores o acciones de cualquier usuario o publicacion.

El MVP debe disenarse alrededor de permisos reales disponibles en APIs de Meta y cuentas autorizadas.

### 8.2 Enfoque recomendado para MVP

Usar una integracion prudente:

- Influencer conecta su cuenta profesional mediante OAuth de Meta.
- Travelgram registra publicaciones/campanas vinculadas.
- Se almacenan IDs, enlaces y metricas permitidas por la API.
- Las recompensas se basan preferentemente en acciones dentro de Travelgram o en eventos verificables mediante permisos disponibles.

### 8.3 Alternativas de validacion

Segun permisos disponibles:

- Validar engagement dentro de Travelgram.
- Usar enlaces de campana rastreables.
- Usar codigos promocionales.
- Usar formularios o retos internos.
- Usar prueba de participacion manual en campanas de alto valor.

### 8.4 Fase avanzada

Cuando se confirme el alcance de la API de Meta:

- Sincronizacion de publicaciones de Instagram.
- Lectura de metricas agregadas permitidas.
- Validacion de comentarios o menciones si la API lo permite.
- Webhooks para eventos disponibles.
- Dashboard comparativo Travelgram/Instagram.

## 9. Arquitectura tecnica recomendada

### 9.1 Principio tecnico

Para MVP se recomienda una arquitectura modular monolitica o backend modular, no microservicios completos desde el primer dia. Esto reduce coste, complejidad y riesgo.

### 9.2 Stack recomendado

Frontend:

- React Native + Expo para app movil.
- Alternativa inicial: web responsive si se quiere validar antes de app store.

Backend:

- Node.js con NestJS.
- Alternativa: FastAPI.

Base de datos:

- PostgreSQL.

Storage:

- S3 compatible para imagenes y videos.

Auth:

- Google.
- Apple.
- Email.
- OAuth Meta para influencers cuando aplique.

Admin:

- Panel web interno.

Analitica:

- Eventos de producto desde MVP.
- Dashboard basico inicial.
- Futuro: BigQuery, Snowflake o similar.

### 9.3 Modulos backend

- Auth y usuarios.
- Influencers.
- Sponsors.
- Campanas.
- Posts.
- Acciones de usuario.
- Wallet.
- Ledger de millas.
- Reglas de recompensa.
- Anti-fraude basico.
- Notificaciones.
- Admin.
- Integraciones externas.
- Reporting.

### 9.4 Entidades principales

User:

- id
- email
- name
- country
- role
- created_at

InfluencerProfile:

- id
- user_id
- display_name
- social_handle
- verification_status
- follower_count_snapshot

Sponsor:

- id
- name
- type
- country
- contact_email

Campaign:

- id
- title
- description
- influencer_id
- sponsor_id
- total_miles_pool
- remaining_miles
- start_at
- end_at
- status

RewardRule:

- id
- campaign_id
- action_type
- miles_amount
- max_rewards
- per_user_limit

UserAction:

- id
- user_id
- campaign_id
- action_type
- source
- validation_status
- fraud_score
- created_at

Wallet:

- id
- user_id
- balance

LedgerTransaction:

- id
- wallet_id
- campaign_id
- amount
- type
- status
- created_at

Redemption:

- id
- user_id
- amount
- reward_type
- status
- partner_reference

## 10. Seguridad, fraude y compliance

### 10.1 Riesgos

- Bots generando likes o acciones falsas.
- Usuarios creando multiples cuentas.
- Campanas con recompensas explotables.
- Promesas de millas no respaldadas.
- Tratamiento de datos personales.
- Uso indebido de datos de Instagram.
- Reclamaciones por recompensas no entregadas.

### 10.2 Medidas MVP

- Rate limiting.
- Verificacion de email.
- Device fingerprint basico.
- Limites por usuario y campana.
- Estados pending antes de aprobar recompensas.
- Revision manual para recompensas altas.
- Logs de auditoria.
- Terminos y condiciones claros.
- Politica de privacidad GDPR.
- Separacion entre millas internas y millas reales de partner.

### 10.3 Medidas fase avanzada

- Scoring antifraude.
- Deteccion de patrones anormales.
- KYC para canjes de alto valor.
- Verificacion de PNR o booking reference con aerolinea.
- OCR de boarding pass cuando aplique.
- Revision semiautomatica.
- Modelos ML si el volumen lo justifica.

## 11. Modelo de negocio

### 11.1 Ingresos potenciales

- Suscripcion de influencers.
- Fee por campana.
- Margen sobre millas o recompensas financiadas.
- Analitica para aerolineas y sponsors.
- Campanas patrocinadas.
- Marketplace de experiencias.
- Acuerdos B2B con aerolineas, destinos o promotores.

### 11.2 Segmentos de influencer

Modelo orientativo:

- Mega influencer: mas de 1M seguidores.
- Mid influencer: 100k a 500k seguidores.
- Micro influencer: menos de 100k seguidores.

Para MVP, no se recomienda empezar cobrando a todos los perfiles. Mejor usar pilotos seleccionados.

### 11.3 Modelo recomendado para piloto

- 1 a 3 influencers fuertes.
- 1 sponsor o aerolinea piloto.
- Pool cerrado de millas o vouchers.
- Campana de duracion limitada.
- Objetivos claros: registros, engagement, coste por accion, retencion.

## 12. Roadmap

### Fase 0 - Definicion

Duracion estimada: 2 a 4 semanas.

Entregables:

- Documento maestro.
- Alcance MVP cerrado.
- Wireframes principales.
- Validacion legal inicial.
- Analisis API Meta.
- Modelo economico de millas.

### Fase 1 - Prototipo UX

Duracion estimada: 3 a 5 semanas.

Entregables:

- Prototipo navegable.
- Pantallas fan.
- Pantallas influencer.
- Wallet.
- Campana.
- Admin basico.

### Fase 2 - MVP tecnico

Duracion estimada: 10 a 16 semanas.

Entregables:

- Backend funcional.
- App o web responsive.
- Registro/login.
- Campanas.
- Acciones recompensadas.
- Wallet.
- Ledger.
- Admin.
- Reporting basico.

### Fase 3 - Piloto cerrado

Duracion estimada: 6 a 8 semanas.

Entregables:

- Influencers piloto.
- Campanas reales limitadas.
- Pool de recompensas controlado.
- Medicion de engagement.
- Deteccion de fraude basica.
- Feedback de usuarios.

### Fase 4 - Integraciones avanzadas

Entregables:

- Integracion Meta mas profunda si permisos lo permiten.
- Integracion con partner de aerolinea.
- Canje automatizado.
- Analitica avanzada.
- Sponsors multiples.

## 13. KPIs

### Producto

- Usuarios registrados.
- Usuarios activos diarios y mensuales.
- Ratio de onboarding completado.
- Participacion por campana.
- Retencion D1, D7, D30.
- Conversion de visualizacion a accion.

### Influencers

- Influencers activos.
- Campanas creadas.
- Engagement por campana.
- Coste por accion.
- Fans activados por influencer.

### Millas

- Millas emitidas.
- Millas aprobadas.
- Millas rechazadas.
- Millas canjeadas.
- Saldo pendiente total.
- Coste por milla emitida.

### Sponsors / aerolineas

- Alcance de campana.
- Usuarios nuevos generados.
- Engagement cualificado.
- Coste por usuario activado.
- Conversion a registro, click, reserva o canje.

### Riesgo

- Acciones sospechosas.
- Usuarios bloqueados.
- Recompensas revertidas.
- Tasa de revision manual.

## 14. Priorizacion inicial de partners aereos

El Excel disponible incluye aerolineas principales por pais. Para un piloto, conviene priorizar paises con:

- Alto volumen turistico.
- Alta presencia de influencers.
- Buena afinidad con conciertos y eventos.
- Aerolineas con programas de fidelizacion conocidos.

Mercados iniciales recomendados:

- Espana: Iberia, Vueling, Air Europa, Binter Canarias.
- Reino Unido: British Airways, Virgin Atlantic, easyJet.
- Francia: Air France, Transavia France.
- Alemania: Lufthansa, Eurowings, Condor.
- Estados Unidos: American Airlines, Delta, United, Southwest.
- Mexico: Aeromexico, Volaris, VivaAerobus.
- Colombia: Avianca, LATAM Colombia.

Para MVP, Espana o Espana + Reino Unido son opciones razonables por cercania operativa y potencial de pilotos.

## 15. Decisiones pendientes

Antes de programar conviene cerrar estas decisiones:

1. ¿MVP app movil o web responsive primero?
2. ¿Las primeras millas seran internas Travelgram, vouchers o millas reales de partner?
3. ¿Primer piloto con aerolinea, promotor de concierto, destino turistico o marca?
4. ¿Influencers objetivo: mega celebrities o creadores medianos mas accesibles?
5. ¿La interaccion recompensada ocurrira dentro de Travelgram, en Instagram o en ambos?
6. ¿Se requiere canje real en la primera version o basta con wallet y recompensas manuales?
7. ¿Travelgram empieza como producto B2C, B2B2C o herramienta de campanas para influencers?

## 16. Recomendacion estrategica

La version inicial debe enfocarse como B2B2C:

- Travelgram firma o simula un acuerdo con sponsor/partner.
- El sponsor financia un pool de recompensas.
- Un influencer activa a su audiencia.
- Los fans entran, participan y ganan millas internas.
- Travelgram mide resultados y demuestra valor.

Esto evita depender desde el dia uno de una integracion completa con aerolineas o Instagram, pero mantiene viva la vision grande del producto.

## 17. Backlog inicial para desarrollo

### Epic 1 - Fundacion

- Configurar repositorio.
- Definir stack.
- Configurar base de datos.
- Crear sistema de autenticacion.
- Crear roles: fan, influencer, sponsor, admin.

### Epic 2 - Usuarios y perfiles

- Registro de fan.
- Perfil basico.
- Perfil influencer.
- Verificacion manual de influencer.
- Selector de intereses.

### Epic 3 - Campanas

- Crear campana.
- Definir pool de millas.
- Definir reglas de recompensa.
- Publicar campana.
- Pausar/cerrar campana.

### Epic 4 - Feed y participacion

- Ver campanas activas.
- Ver detalle de campana.
- Ejecutar accion recompensada.
- Validar accion.
- Mostrar resultado.

### Epic 5 - Wallet y ledger

- Crear wallet por usuario.
- Registrar transacciones.
- Calcular saldo.
- Mostrar historial.
- Revertir transacciones desde admin.

### Epic 6 - Admin

- Gestionar usuarios.
- Gestionar influencers.
- Gestionar sponsors.
- Gestionar campanas.
- Revisar acciones sospechosas.
- Exportar reporte.

### Epic 7 - Reporting

- Metricas por campana.
- Millas emitidas.
- Participacion por accion.
- Ranking de usuarios.
- Dashboard influencer.

### Epic 8 - Integraciones

- OAuth Meta para influencer.
- Enlace de publicaciones Instagram.
- Tracking de links.
- Preparacion de API para partners.

## 18. Primer entregable tecnico recomendado

El primer entregable de programacion debe ser un prototipo funcional minimo:

- Backend con usuarios, campanas, wallet y ledger.
- Frontend web o movil con flujo fan.
- Panel simple de admin.
- Datos demo de un influencer tipo Shakira y una campana de concierto.
- Recompensa: "Da like y gana 1 milla" dentro de Travelgram.
- Promocion especial: "Participa y gana hasta 100 millas".

Este prototipo permitira validar la experiencia antes de invertir en integraciones complejas.

## 19. Fuentes consolidadas

Este documento consolida el material de:

- TRAVELGRAM_01J2_RESUMEN_EJECUTIVO_02.docx
- TRAVELGRAM_01F_APPFLOW_01.docx
- principales_aerolineas_por_pais.xlsx
- TRAVELGRAM_RESUMEN_EJECUTIVO_01A.pdf
- TRAVELGRAM_WORKFLOW_01A_BORRADOR.pdf
- TRAVELGRAM - DAFO Y ANALISIS CRITICO_01D_BORRADOR.pdf

Nota: los PDF disponibles parecen requerir conversion/OCR para extraer texto completo con fiabilidad. La version actual se apoya principalmente en los documentos Word y el Excel, que si son legibles como fuente estructurada.

