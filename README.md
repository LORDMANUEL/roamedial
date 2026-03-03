# ARQUITECTURA TÉCNICA Y SISTEMAS
## Plataforma de Ventas de Experiencias Turísticas - Roatán

---

## 🏗️ ARQUITECTURA DEL SISTEMA

### **1. ARQUITECTURA DE MICROSERVICIOS**

```
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY (Kong/AWS)                    │
│                    - Rate Limiting                           │
│                    - Authentication                          │
│                    - Load Balancing                          │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   AUTH SVC    │   │  BOOKING SVC  │   │ PAYMENT SVC   │
│  (Node.js)    │   │  (Python)     │   │  (Node.js)    │
└───────────────┘   └───────────────┘   └───────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ INVENTORY SVC │   │ ACCOUNTING SVC│   │  CRM SVC      │
│  (Python)     │   │  (Java/SAP)   │   │  (Python)     │
└───────────────┘   └───────────────┘   └───────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            ▼
                ┌───────────────────────┐
                │   MESSAGE QUEUE       │
                │   (RabbitMQ/Kafka)    │
                └───────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│  PostgreSQL   │   │    Redis      │   │  MongoDB      │
│  (Principal)  │   │   (Cache)     │   │   (Logs)      │
└───────────────┘   └───────────────┘   └───────────────┘
```

### **2. STACK TECNOLÓGICO DETALLADO**

#### **Backend - Microservicios**

**Servicio de Autenticación (Auth Service)**
- **Lenguaje**: Node.js 20.x LTS
- **Framework**: Express.js 4.18+
- **Autenticación**:
  - JWT (jsonwebtoken 9.x)
  - OAuth 2.0 (passport.js)
  - Bcrypt para hashing (bcrypt 5.x)
- **Base de datos**: PostgreSQL 15+ (usuarios, permisos)
- **Cache**: Redis 7.x (sessions, tokens)
- **Librerías clave**:
  - helmet (seguridad headers)
  - cors (CORS policy)
  - express-rate-limit (protección DDoS)
  - joi (validación de datos)

**Servicio de Reservas (Booking Service)**
- **Lenguaje**: Python 3.11+
- **Framework**: FastAPI 0.104+
- **ORM**: SQLAlchemy 2.0+ con Alembic (migraciones)
- **Validación**: Pydantic 2.x
- **Base de datos**: PostgreSQL 15+ (reservas, paquetes)
- **Queue**: Celery 5.x + RabbitMQ (tareas asíncronas)
- **Librerías clave**:
  - asyncpg (PostgreSQL async)
  - python-multipart (file uploads)
  - aioredis (Redis async)
  - APScheduler (cron jobs)

**Servicio de Pagos (Payment Service)**
- **Lenguaje**: Node.js 20.x LTS (TypeScript 5.x)
- **Framework**: NestJS 10.x
- **PCI DSS Compliance**: Módulos certificados
- **Integraciones**:
  - Stripe SDK (stripe 13.x)
  - PayPal SDK (paypal-rest-sdk)
  - Bancatlan API (Honduras)
  - BAC Credomatic API
- **Base de datos**: PostgreSQL 15+ (transacciones)
- **Logging**: Winston + Elasticsearch
- **Seguridad**:
  - Encriptación AES-256
  - Tokenización de tarjetas
  - 3D Secure v2

**Servicio de Inventario (Inventory Service)**
- **Lenguaje**: Python 3.11+
- **Framework**: FastAPI 0.104+
- **Base de datos**:
  - PostgreSQL 15+ (inventario estructurado)
  - Redis (disponibilidad en tiempo real)
- **Algoritmos**:
  - Yield Management (optimización de precios)
  - Overbooking controlado
- **Librerías**:
  - pandas (análisis de datos)
  - numpy (cálculos)
  - scikit-learn (ML para predicción de demanda)

**Servicio Contable (Accounting Service)**
- **Lenguaje**: Java 17 LTS (Spring Boot 3.x)
- **Framework**: Spring Boot 3.1+
- **Base de datos**: PostgreSQL 15+ (contabilidad)
- **Integración SAP**:
  - SAP Business One SDK
  - RFC/BAPI calls
  - Web Services SOAP/REST
- **Librerías**:
  - Hibernate ORM 6.x
  - Apache POI (Excel)
  - iText (PDF generación)
  - Jackson (JSON processing)

**Servicio de CRM**
- **Lenguaje**: Python 3.11+
- **Framework**: Django 4.2+ (Django REST Framework)
- **Base de datos**: PostgreSQL 15+
- **Email**:
  - SendGrid API
  - Mailgun API
- **SMS**: Twilio SDK
- **WhatsApp**: WhatsApp Business API
- **Analytics**: Segment.io integration

**Servicio de Facturación Electrónica SAR**
- **Lenguaje**: Java 17 (Spring Boot)
- **Estándares**:
  - XML según normativa SAR Honduras
  - Firma digital (certificado digital SAR)
  - Web Services SAR
- **Librerías**:
  - Apache XMLBeans (generación XML)
  - BouncyCastle (firma digital)
  - Apache CXF (SOAP clients)

#### **Frontend**

**App Móvil**
- **Framework**: React Native 0.73+
- **Lenguaje**: TypeScript 5.x
- **State Management**: Redux Toolkit + RTK Query
- **Navegación**: React Navigation 6.x
- **UI**: React Native Paper / Native Base
- **Maps**: react-native-maps
- **Payments**:
  - react-native-stripe-sdk
  - react-native-paypal
- **Push Notifications**: Firebase Cloud Messaging
- **Offline**: Redux Persist + AsyncStorage
- **Testing**: Jest + React Native Testing Library

**Web Admin Panel**
- **Framework**: React 18.x con Vite
- **Lenguaje**: TypeScript 5.x
- **UI Library**:
  - Material-UI (MUI) 5.x
  - Ant Design 5.x
- **State Management**: Zustand / Redux Toolkit
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Charts**:
  - Recharts
  - ApexCharts
  - D3.js (custom)
- **Tables**: TanStack Table (React Table)
- **Calendar**: FullCalendar
- **Maps**: Google Maps React
- **Real-time**: Socket.io client
- **Testing**: Vitest + Testing Library

**Web Pública (E-commerce)**
- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript 5.x
- **Rendering**: Server-Side Rendering (SSR)
- **UI**: Tailwind CSS 3.x + shadcn/ui
- **SEO**: next-seo, schema.org structured data
- **Analytics**: Google Analytics 4, Facebook Pixel
- **CMS**: Contentful / Strapi (headless)
- **Testing**: Playwright (E2E)

#### **Bases de Datos**

**PostgreSQL 15+ (Principal)**
```sql
-- Esquema de bases de datos separadas
- roatan_auth (usuarios, roles, permisos)
- roatan_bookings (reservas, paquetes, itinerarios)
- roatan_inventory (hoteles, tours, vehículos)
- roatan_accounting (contabilidad, facturación)
- roatan_crm (clientes, comunicaciones)
```

**Redis 7.x (Cache y Sessions)**
```
- Sesiones de usuario (TTL: 24h)
- Cache de disponibilidad (TTL: 5min)
- Rate limiting
- Real-time inventory locks
- Queue de trabajos
```

**MongoDB 6.x (Logs y Analytics)**
```
- Logs de aplicación
- Eventos de usuario
- Analytics data
- Audit trails
```

**Elasticsearch 8.x (Búsqueda)**
```
- Búsqueda de paquetes
- Búsqueda de clientes
- Full-text search
```

#### **Infraestructura y DevOps**

**Cloud Provider**: AWS (Amazon Web Services)
```
- EC2: Compute instances
- ECS/Fargate: Containerización
- RDS: Managed PostgreSQL
- ElastiCache: Managed Redis
- S3: Object storage (imágenes, documentos)
- CloudFront: CDN
- Route 53: DNS
- ALB: Application Load Balancer
- CloudWatch: Monitoring y logs
- SNS/SQS: Mensajería
- Lambda: Funciones serverless
- API Gateway: API management
```

**Containerización**
- Docker 24.x
- Docker Compose (desarrollo)
- Kubernetes 1.28+ (producción)
- Helm Charts (despliegue K8s)

**CI/CD Pipeline**
```
GitHub Actions / GitLab CI:
1. Code push → GitHub
2. Linting (ESLint, Pylint)
3. Testing (Jest, Pytest)
4. Security scan (Snyk, SonarQube)
5. Build Docker images
6. Push to ECR
7. Deploy to staging
8. E2E tests (Playwright)
9. Manual approval
10. Deploy to production
11. Rollback automático si falla
```

**Monitoring y Observabilidad**
- **APM**: New Relic / Datadog
- **Logs**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Metrics**: Prometheus + Grafana
- **Errors**: Sentry
- **Uptime**: Pingdom / UptimeRobot
- **Alerting**: PagerDuty

---

## 🔄 FLUJOS DEL SISTEMA

### **FLUJO 1: CREACIÓN DE PAQUETE TURÍSTICO**

```
┌────────────────────────────────────────────────────┐
│ 1. ADMIN CREA PAQUETE                              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 2. VALIDACIÓN DE DATOS                             │
│    - Campos obligatorios completos                 │
│    - Precios coherentes                            │
│    - Fechas válidas                                │
│    - Componentes existen en inventario             │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 3. VERIFICACIÓN DE DISPONIBILIDAD                  │
│    - Check habitaciones hotel (API PMS)            │
│    - Check cupos tours                             │
│    - Check vehículos traslado                      │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 4. CÁLCULO AUTOMÁTICO DE COSTOS                    │
│    - Costo hotel × noches                          │
│    - Costo tours × pax                             │
│    - Costo traslados × trayectos                   │
│    - Costo comidas × plan alimenticio              │
│    - Comisiones proveedores                        │
│    - COSTO TOTAL = Σ componentes                   │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 5. DEFINICIÓN DE PRECIO DE VENTA                   │
│    - Margen deseado (%)                            │
│    - PRECIO BASE = COSTO × (1 + MARGEN)            │
│    - Impuestos (15% ISV Honduras)                  │
│    - PRECIO FINAL = PRECIO BASE × 1.15             │
│    - Redondeo a .00 o .99                          │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 6. CREACIÓN DE ITINERARIO                          │
│    - Algoritmo optimiza orden de actividades       │
│    - Considera distancias geográficas              │
│    - Tiempos de traslado                           │
│    - Horarios de operación                         │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 7. GENERACIÓN DE CONTENIDO                         │
│    - Upload imágenes → S3                          │
│    - Resize automático (thumbnail, medium, large)  │
│    - Compresión (WebP)                             │
│    - CDN invalidation                              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 8. INDEXACIÓN PARA BÚSQUEDA                        │
│    - Datos → Elasticsearch                         │
│    - Tags, categorías, ubicaciones                 │
│    - Full-text description                         │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 9. PUBLICACIÓN                                     │
│    - Estado: BORRADOR → ACTIVO                     │
│    - Webhook a sitio web                           │
│    - Cache invalidation (Redis)                    │
│    - Notificación a equipo de marketing            │
│    - Log de auditoría                              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ 10. REGISTRO CONTABLE                              │
│     - Crear cuenta de inventario en SAP            │
│     - SKU único generado                           │
│     - Categoría contable asignada                  │
└────────────────────────────────────────────────────┘
```

### **FLUJO 2: PROCESO DE RESERVA COMPLETO**

```
┌────────────────────────────────────────────────────┐
│ CLIENTE BUSCA PAQUETE                              │
│ - Elasticsearch query                              │
│ - Filtros aplicados                                │
│ - Resultados rankeados por relevancia              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ SELECCIONA PAQUETE                                 │
│ - Carga detalles desde DB + Cache                  │
│ - Analytics event: "product_viewed"                │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ SELECCIONA FECHAS Y PASAJEROS                      │
│ - Query disponibilidad en tiempo real              │
│ - Lock temporal de cupos (5 minutos en Redis)      │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ CÁLCULO DE PRECIO DINÁMICO                         │
│                                                     │
│ PRECIO_FINAL = PRECIO_BASE × PAX                   │
│              + SUPLEMENTOS                         │
│              - DESCUENTOS                          │
│              + ISV (15%)                           │
│                                                     │
│ Factores dinámicos:                                │
│ - Temporada (alta/baja)                            │
│ - Ocupación actual (yield management)              │
│ - Días de antelación                               │
│ - Tamaño de grupo (descuentos bulk)                │
│ - Cupones aplicados                                │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ DATOS DEL CLIENTE                                  │
│ - Validación de email/teléfono                     │
│ - Verificación anti-fraude                         │
│ - Check lista negra                                │
│ - Crear/actualizar perfil CRM                      │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ PROCESO DE PAGO                                    │
└────────────────────────────────────────────────────┘
                    ↓
    ┌───────────────┴───────────────┐
    ▼                               ▼
┌─────────────────┐        ┌─────────────────┐
│ TARJETA         │        │ TRANSFERENCIA   │
│                 │        │                 │
│ 1. Tokenización │        │ 1. Generar      │
│ 2. 3D Secure    │        │    referencia   │
│ 3. Authorization│        │ 2. Instrucciones│
│ 4. Capture      │        │ 3. Notificación │
│ 5. Webhook      │        │    webhook      │
└─────────────────┘        └─────────────────┘
    │                               │
    └───────────────┬───────────────┘
                    ▼
┌────────────────────────────────────────────────────┐
│ CONFIRMACIÓN DE PAGO                               │
│ - Update estado: PENDING → CONFIRMED               │
│ - Release lock temporal                            │
│ - Commit reserva a DB                              │
│ - Generar número de confirmación único             │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ ASIGNACIÓN DE RECURSOS                             │
│ - Reserva hotel (API PMS o manual)                 │
│ - Bloqueo cupos tours                              │
│ - Asignación vehículo traslado                     │
│ - Pre-asignación de habitación                     │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ REGISTRO CONTABLE AUTOMÁTICO                       │
│                                                     │
│ ASIENTO DIARIO:                                    │
│ DEBE:                                              │
│   - Caja/Banco ...................... $1,500       │
│   - Comisión Tarjeta (3%) ........... $45          │
│                                                     │
│ HABER:                                             │
│   - Ingreso por Venta ............... $1,343.48    │
│   - ISV por Pagar (15%) ............. $201.52      │
│                                                     │
│ → Envío a SAP Business One via API                 │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ GENERACIÓN DE FACTURA ELECTRÓNICA SAR              │
│                                                     │
│ 1. Generar XML según formato SAR                   │
│ 2. Firma digital con certificado                   │
│ 3. Envío a SAR via Web Service                     │
│ 4. Recepción CAI (Código de Autorización)          │
│ 5. Generar PDF con CAI                             │
│ 6. Numeración correlativa automática               │
│ 7. Almacenar en S3                                 │
│                                                     │
│ Campos obligatorios SAR:                           │
│ - RTN emisor                                       │
│ - RTN cliente (si aplica)                          │
│ - CAI vigente                                      │
│ - Rango de facturación                             │
│ - Fecha límite de emisión                          │
│ - Detalle de servicios                             │
│ - ISV desglosado                                   │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ GENERACIÓN DE DOCUMENTOS                           │
│ - Confirmación de reserva (PDF)                    │
│ - Vouchers por servicio                            │
│ - Códigos QR individuales                          │
│ - Itinerario detallado                             │
│ - Información de contacto emergencia               │
│ - Guía de viaje Roatán                             │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ NOTIFICACIONES                                     │
│                                                     │
│ Email al cliente:                                  │
│ - Confirmación inmediata                           │
│ - Adjuntos: Factura + Vouchers + Itinerario        │
│                                                     │
│ SMS al cliente:                                    │
│ - Número de confirmación                           │
│ - Link a app para seguimiento                      │
│                                                     │
│ WhatsApp:                                          │
│ - Mensaje de bienvenida                            │
│ - Datos de contacto 24/7                           │
│                                                     │
│ Notificaciones internas:                           │
│ - Equipo de operaciones                            │
│ - Proveedor hotel                                  │
│ - Coordinador de tours                             │
│ - Dispatcher de traslados                          │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ PROGRAMACIÓN DE RECORDATORIOS                      │
│                                                     │
│ T-7 días: "Tu viaje se acerca"                     │
│ T-3 días: "Prepara tu maleta"                      │
│ T-1 día: "Mañana empieza tu aventura"              │
│ T-0 (6am): "¡Hoy es el día! Detalles de traslado"  │
│ T+1 día (post): "¿Cómo va tu experiencia?"         │
│ T+final: "Esperamos tu feedback"                   │
│                                                     │
│ → Scheduler (APScheduler/Celery Beat)              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ ANALYTICS Y TRACKING                               │
│ - Event: "purchase_completed"                      │
│ - Revenue: $1,500                                  │
│ - Product: "Paquete Paradise 5D/4N"                │
│ - Attribution: Google Ads / Organic / Direct       │
│ - Customer LTV update                              │
│ → Google Analytics 4, Facebook Pixel, Mixpanel     │
└────────────────────────────────────────────────────┘
```

### **FLUJO 3: OPERACIONES DEL DÍA DEL SERVICIO**

```
DÍA DEL SERVICIO (D-DAY)
│
├─► 06:00 AM - Sistema envía notificación push
│   "Tu traslado llegará a las 08:00 AM"
│
├─► 07:30 AM - Asignación automática de vehículo
│   - Algoritmo de optimización de rutas
│   - Considera: múltiples pick-ups, tráfico, horarios
│   - Asigna conductor disponible más cercano
│   - Notificación a conductor (App Operativa)
│
├─► 07:45 AM - Conductor inicia servicio
│   - App Operativa: "Iniciar Ruta"
│   - GPS tracking activo
│   - ETA calculado en tiempo real
│   - Cliente ve ubicación en vivo (App Cliente)
│
├─► 08:00 AM - Llegada a punto de recogida
│   - Check-in digital:
│     * Conductor escanea QR del cliente
│     * o Cliente escanea QR del conductor
│   - Foto de confirmación (opcional)
│   - Status update: "En camino al hotel"
│
├─► 09:00 AM - Llegada al hotel
│   - Check-in digital en hotel
│   - Escaneo QR de voucher
│   - Asignación de habitación
│   - Envío de credenciales WiFi automático
│   - Status: "Check-in completado"
│
├─► Durante la estadía
│   ├─► Sistema monitorea:
│   │   - Tours programados
│   │   - Restaurantes reservados
│   │   - Traslados internos
│   │
│   ├─► Recordatorios automáticos:
│   │   - "Tour de snorkel mañana 9:00 AM"
│   │   - "Reserva en restaurante hoy 7:00 PM"
│   │
│   └─► Geofencing alerts:
│       - Si cliente sale de zona segura → alerta
│       - Sugerencias basadas en ubicación
│
├─► Check-in de Tours
│   - Guía escanea QR de participantes
│   - Control de asistencia
│   - Lista de participantes actualizada
│   - Incidencias reportadas en tiempo real
│
└─► Check-out y Finalización
    - Check-out digital hotel
    - Traslado de regreso programado
    - Survey post-servicio enviado
    - Status: "Completado"
    - Trigger: Request review
```

### **FLUJO 4: FACTURACIÓN ELECTRÓNICA SAR HONDURAS**

```
┌────────────────────────────────────────────────────┐
│ VENTA CONFIRMADA                                   │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ VALIDACIÓN PRE-FACTURACIÓN                         │
│ - CAI vigente (Código de Autorización Impresión)  │
│ - Rango de facturación disponible                 │
│ - Fecha límite de emisión no vencida              │
│ - Correlativo siguiente disponible                │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ CONSTRUCCIÓN DE FACTURA                            │
│                                                     │
│ ENCABEZADO:                                        │
│ - Nombre emisor: "Roatán Experiences S. de R.L."  │
│ - RTN emisor: 08019999999999                       │
│ - Dirección: West End, Roatán, Islas de la Bahía  │
│ - Teléfono: +504-9999-9999                         │
│ - Correo: facturacion@roatanexp.com                │
│ - CAI: A1B2C3-D4E5F6-G7H8I9-J0K1L2-M3N4O5         │
│ - Rango autorizado: 001-001-01-00000001            │
│                     a 001-001-01-00005000          │
│ - Fecha límite emisión: 31/12/2026                 │
│                                                     │
│ DATOS CLIENTE:                                     │
│ - RTN (si es contribuyente)                        │
│ - Nombre / Razón Social                            │
│ - Dirección (opcional para turistas)               │
│ - Correo electrónico                               │
│                                                     │
│ DETALLE DE SERVICIOS:                              │
│                                                     │
│ 1. Hospedaje Hotel Paradise (4 noches)             │
│    Cantidad: 4                                     │
│    Precio unitario: L 2,500.00                     │
│    Exento: L 0.00                                  │
│    Gravado 15%: L 10,000.00                        │
│    ISV 15%: L 1,500.00                             │
│    Total: L 11,500.00                              │
│                                                     │
│ 2. Tour de Snorkel West Bay                        │
│    Cantidad: 1                                     │
│    Precio unitario: L 1,200.00                     │
│    Gravado 15%: L 1,200.00                         │
│    ISV 15%: L 180.00                               │
│    Total: L 1,380.00                               │
│                                                     │
│ 3. Traslados Aeropuerto-Hotel-Aeropuerto           │
│    Cantidad: 2                                     │
│    Precio unitario: L 600.00                       │
│    Gravado 15%: L 1,200.00                         │
│    ISV 15%: L 180.00                               │
│    Total: L 1,380.00                               │
│                                                     │
│ TOTALES:                                           │
│ - Subtotal gravado 15%: L 12,400.00                │
│ - ISV 15%: L 1,860.00                              │
│ - TOTAL A PAGAR: L 14,260.00                       │
│                                                     │
│ Original: Cliente                                  │
│ Duplicado: Emisor (archivo)                        │
│                                                     │
│ "La factura es beneficio de todos,                 │
│  exíjala y contribuya con Honduras"                │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ GENERACIÓN XML SEGÚN FORMATO SAR                   │
│                                                     │
│ <?xml version="1.0" encoding="UTF-8"?>             │
│ <FacturaElectronica>                               │
│   <Encabezado>                                     │
│     <NumeroFactura>001-001-01-00000123</...>       │
│     <FechaEmision>2026-03-02T10:30:00</...>        │
│     <RtnEmisor>08019999999999</RtnEmisor>          │
│     <CAI>A1B2C3-D4E5F6-...</CAI>                   │
│     <!-- ... más campos ... -->                    │
│   </Encabezado>                                    │
│   <Receptor>                                       │
│     <RtnReceptor>...</RtnReceptor>                 │
│     <!-- ... -->                                   │
│   </Receptor>                                      │
│   <DetalleFactura>                                 │
│     <Item>                                         │
│       <Descripcion>Hospedaje...</Descripcion>      │
│       <!-- ... -->                                 │
│     </Item>                                        │
│   </DetalleFactura>                                │
│   <Totales>                                        │
│     <SubTotal>12400.00</SubTotal>                  │
│     <ISV>1860.00</ISV>                             │
│     <Total>14260.00</Total>                        │
│   </Totales>                                       │
│ </FacturaElectronica>                              │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ FIRMA DIGITAL                                      │
│ - Certificado digital SAR                          │
│ - Algoritmo: SHA-256 con RSA                       │
│ - Timestamp inclusion                              │
│ - Hash del documento                               │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ TRANSMISIÓN A SAR                                  │
│ - Web Service SOAP/REST SAR                        │
│ - URL: https://webservice.sar.gob.hn/...           │
│ - Timeout: 30 segundos                             │
│ - Retry: 3 intentos con backoff                    │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ RESPUESTA SAR                                      │
│ - Código de respuesta: 200 OK                      │
│ - Estado: ACEPTADA / RECHAZADA                     │
│ - Mensaje de validación                            │
│ - Timestamp de recepción SAR                       │
└────────────────────────────────────────────────────┘
                    ↓
        ┌───────────┴───────────┐
        ▼                       ▼
┌─────────────┐        ┌─────────────────┐
│  ACEPTADA   │        │   RECHAZADA     │
└─────────────┘        └─────────────────┘
        │                       │
        │                       ├─► Log error
        │                       ├─► Notificar admin
        │                       ├─► Marcar factura pendiente
        │                       └─► Intentar corrección
        ↓
┌────────────────────────────────────────────────────┐
│ GENERACIÓN PDF CON FORMATO OFICIAL SAR             │
│ - Template pre-aprobado por SAR                    │
│ - Código de barras con número de factura           │
│ - Código QR con verificación                       │
│ - Leyendas obligatorias SAR                        │
│ - Logo empresa                                     │
│ - Toda la información de la factura                │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ ALMACENAMIENTO                                     │
│ - XML original → S3 (retención 5 años)             │
│ - PDF firmado → S3                                 │
│ - Metadata → PostgreSQL                            │
│ - Index → Elasticsearch (búsqueda rápida)          │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ ENVÍO AL CLIENTE                                   │
│ - Email con PDF adjunto                            │
│ - Link de descarga en portal cliente               │
│ - Disponible en app móvil                          │
│ - Opción de imprimir                               │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ SINCRONIZACIÓN CON SAP BUSINESS ONE                │
│ - Registro de factura en SAP                       │
│ - Actualización de inventario                      │
│ - Actualización de cuentas por cobrar              │
│ - Libro de ventas                                  │
└────────────────────────────────────────────────────┘
                    ↓
┌────────────────────────────────────────────────────┐
│ REPORTES AUTOMÁTICOS A SAR                         │
│ - Envío mensual de libro de ventas                 │
│ - Declaración de ISV                               │
│ - Reporte de facturas anuladas                     │
└────────────────────────────────────────────────────┘
```

---

## 📊 SISTEMA CONTABLE COMPLETO

### **PLAN DE CUENTAS (Adaptado a Honduras)**

```
ACTIVOS
├─ 1000 ACTIVO CORRIENTE
│  ├─ 1100 EFECTIVO Y EQUIVALENTES
│  │  ├─ 1101 Caja General
│  │  ├─ 1102 Caja Chica
│  │  ├─ 1110 Bancos
│  │  │  ├─ 1111 Banco Atlántida - Cuenta Corriente
│  │  │  ├─ 1112 BAC Honduras - Cuenta Ahorro
│  │  │  ├─ 1113 Banco Ficohsa - USD
│  │  │  └─ 1114 Banco Davivienda - Nómina
│  │  ├─ 1120 Procesadoras de Pago
│  │  │  ├─ 1121 Stripe (Pendiente de transferencia)
│  │  │  ├─ 1122 PayPal (Pendiente de transferencia)
│  │  │  └─ 1123 Tigo Money
│  │  └─ 1130 Inversiones a Corto Plazo
│  │
│  ├─ 1200 CUENTAS POR COBRAR
│  │  ├─ 1201 Clientes Nacionales
│  │  ├─ 1202 Clientes Internacionales
│  │  ├─ 1203 Agencias de Viaje por Cobrar
│  │  ├─ 1210 Provisión para Cuentas Incobrables (-)
│  │  └─ 1220 Anticipos a Proveedores
│  │
│  ├─ 1300 INVENTARIOS
│  │  ├─ 1301 Paquetes Turísticos (Costo)
│  │  ├─ 1302 Vouchers Pre-comprados
│  │  ├─ 1303 Habitaciones Pre-pagadas
│  │  └─ 1304 Tours Pre-contratados
│  │
│  ├─ 1400 IMPUESTOS POR RECUPERAR
│  │  ├─ 1401 ISV por Recuperar (Crédito Fiscal)
│  │  ├─ 1402 Retenciones ISR (1%)
│  │  └─ 1403 Pagos Anticipados Impuestos
│  │
│  └─ 1500 GASTOS PAGADOS POR ANTICIPADO
│     ├─ 1501 Seguros Pagados por Anticipado
│     ├─ 1502 Alquileres Pagados por Anticipado
│     └─ 1503 Publicidad Pagada por Anticipado
│
├─ 2000 ACTIVO NO CORRIENTE
│  ├─ 2100 PROPIEDAD, PLANTA Y EQUIPO
│  │  ├─ 2101 Edificios
│  │  ├─ 2102 Vehículos
│  │  ├─ 2103 Mobiliario y Equipo
│  │  ├─ 2104 Equipo de Cómputo
│  │  ├─ 2105 Equipo de Comunicación
│  │  └─ 2120 Depreciación Acumulada (-)
│  │
│  ├─ 2200 ACTIVOS INTANGIBLES
│  │  ├─ 2201 Software y Licencias
│  │  ├─ 2202 Desarrollo de Plataforma Web
│  │  ├─ 2203 Marca Comercial
│  │  └─ 2220 Amortización Acumulada (-)
│  │
│  └─ 2300 INVERSIONES A LARGO PLAZO
│     └─ 2301 Inversiones en Proyectos Turísticos

PASIVOS
├─ 3000 PASIVO CORRIENTE
│  ├─ 3100 CUENTAS POR PAGAR
│  │  ├─ 3101 Proveedores Hoteles
│  │  ├─ 3102 Proveedores Tours
│  │  ├─ 3103 Proveedores Transporte
│  │  ├─ 3104 Proveedores Restaurantes
│  │  └─ 3105 Proveedores Varios
│  │
│  ├─ 3200 OBLIGACIONES LABORALES
│  │  ├─ 3201 Sueldos y Salarios por Pagar
│  │  ├─ 3202 Décimo Tercer Mes por Pagar
│  │  ├─ 3203 Décimo Cuarto Mes por Pagar
│  │  ├─ 3204 Vacaciones por Pagar
│  │  ├─ 3205 Preaviso y Cesantía
│  │  ├─ 3210 IHSS por Pagar (Seguridad Social)
│  │  ├─ 3211 RAP por Pagar (Régimen de Aportación Privada)
│  │  └─ 3212 Retenciones ISR Empleados
│  │
│  ├─ 3300 IMPUESTOS POR PAGAR
│  │  ├─ 3301 ISV por Pagar (15%)
│  │  ├─ 3302 ISR por Pagar (25% utilidades)
│  │  ├─ 3303 Retenciones ISR por Pagar
│  │  ├─ 3304 Aporte Solidario por Pagar (5%)
│  │  └─ 3305 Impuesto sobre Activos Netos
│  │
│  ├─ 3400 ANTICIPOS DE CLIENTES
│  │  ├─ 3401 Reservas Pendientes de Confirmar
│  │  └─ 3402 Pagos Parciales Recibidos
│  │
│  ├─ 3500 PRÉSTAMOS POR PAGAR CP
│  │  ├─ 3501 Préstamo Bancario (Porción Corriente)
│  │  └─ 3502 Línea de Crédito
│  │
│  └─ 3600 COMISIONES POR PAGAR
│     ├─ 3601 Comisiones Tarjetas de Crédito
│     ├─ 3602 Comisiones PayPal
│     ├─ 3603 Comisiones Agencias
│     └─ 3604 Comisiones Vendedores
│
└─ 4000 PASIVO NO CORRIENTE
   ├─ 4100 PRÉSTAMOS A LARGO PLAZO
   └─ 4200 PROVISIONES LARGO PLAZO

PATRIMONIO
├─ 5000 CAPITAL
│  ├─ 5001 Capital Social
│  ├─ 5002 Reserva Legal
│  └─ 5003 Utilidades Retenidas
│
└─ 5100 RESULTADOS
   ├─ 5101 Utilidad del Ejercicio
   └─ 5102 Pérdida del Ejercicio (-)

INGRESOS
├─ 6000 INGRESOS OPERACIONALES
│  ├─ 6100 VENTA DE PAQUETES TURÍSTICOS
│  │  ├─ 6101 Paquetes Todo Incluido
│  │  ├─ 6102 Paquetes Parciales
│  │  ├─ 6103 Paquetes Personalizados
│  │  └─ 6104 Paquetes Corporativos
│  │
│  ├─ 6200 VENTA DE SERVICIOS INDIVIDUALES
│  │  ├─ 6201 Hospedaje (sin paquete)
│  │  ├─ 6202 Tours y Excursiones
│  │  ├─ 6203 Traslados
│  │  └─ 6204 Alimentos y Bebidas
│  │
│  ├─ 6300 COMISIONES GANADAS
│  │  ├─ 6301 Comisiones de Hoteles
│  │  ├─ 6302 Comisiones de Tours
│  │  └─ 6303 Comisiones de Líneas Aéreas
│  │
│  └─ 6400 OTROS INGRESOS OPERACIONALES
│     ├─ 6401 Cargos por Servicio
│     ├─ 6402 Penalidades por Cancelación
│     └─ 6403 Modificaciones de Reserva
│
└─ 6500 INGRESOS NO OPERACIONALES
   ├─ 6501 Intereses Ganados
   ├─ 6502 Diferencial Cambiario Ganado
   └─ 6503 Otros Ingresos

COSTOS
├─ 7000 COSTO DE VENTAS
│  ├─ 7100 COSTO DE PAQUETES
│  │  ├─ 7101 Costo Hospedaje
│  │  ├─ 7102 Costo Tours
│  │  ├─ 7103 Costo Traslados
│  │  ├─ 7104 Costo Alimentos
│  │  └─ 7105 Otros Costos Directos
│  │
│  └─ 7200 COMISIONES SOBRE VENTAS
│     ├─ 7201 Comisiones Agencias
│     ├─ 7202 Comisiones Vendedores
│     └─ 7203 Comisiones Plataformas (Booking, etc.)

GASTOS
├─ 8000 GASTOS OPERACIONALES
│  ├─ 8100 GASTOS DE VENTAS
│  │  ├─ 8101 Publicidad y Marketing
│  │  ├─ 8102 Promociones
│  │  ├─ 8103 Comisiones Tarjetas de Crédito
│  │  ├─ 8104 Material Publicitario
│  │  └─ 8105 Relaciones Públicas
│  │
│  ├─ 8200 GASTOS ADMINISTRATIVOS
│  │  ├─ 8201 Sueldos y Salarios
│  │  ├─ 8202 Décimo Tercer Mes
│  │  ├─ 8203 Décimo Cuarto Mes
│  │  ├─ 8204 Vacaciones
│  │  ├─ 8205 IHSS Patronal
│  │  ├─ 8206 RAP Patronal
│  │  ├─ 8207 Capacitación Personal
│  │  ├─ 8210 Alquiler Oficina
│  │  ├─ 8211 Servicios Públicos
│  │  ├─ 8212 Teléfono e Internet
│  │  ├─ 8213 Material de Oficina
│  │  ├─ 8214 Seguros
│  │  ├─ 8215 Mantenimiento Equipo
│  │  ├─ 8216 Honorarios Profesionales
│  │  ├─ 8217 Servicios Legales
│  │  ├─ 8218 Servicios Contables
│  │  └─ 8219 Licencias y Permisos
│  │
│  ├─ 8300 GASTOS DE TECNOLOGÍA
│  │  ├─ 8301 Hosting y Servidores
│  │  ├─ 8302 Licencias Software
│  │  ├─ 8303 Mantenimiento Plataforma
│  │  ├─ 8304 Soporte Técnico
│  │  ├─ 8305 Pasarelas de Pago (fees)
│  │  └─ 8306 SMS y Email Marketing
│  │
│  └─ 8400 DEPRECIACIÓN Y AMORTIZACIÓN
│     ├─ 8401 Depreciación Edificios
│     ├─ 8402 Depreciación Vehículos
│     ├─ 8403 Depreciación Equipo
│     └─ 8404 Amortización Software
│
└─ 8500 GASTOS FINANCIEROS
   ├─ 8501 Intereses Bancarios
   ├─ 8502 Comisiones Bancarias
   └─ 8503 Diferencial Cambiario Perdido
```

### **ASIENTOS CONTABLES TIPO**

#### **Asiento 1: Venta de Paquete Turístico**

```
Fecha: 02/03/2026
Concepto: Venta Paquete "Paradise 5D/4N" - Reserva #RO-2026-0123
Cliente: John Doe

DEBE:
1121 - Stripe (Pendiente transferencia)    $1,500.00
8103 - Comisión Tarjeta Crédito (3%)          $45.00
                                           ──────────
Total DEBE:                                $1,545.00

HABER:
6101 - Venta Paquetes Todo Incluido       $1,343.48
3301 - ISV por Pagar (15%)                  $201.52
                                           ──────────
Total HABER:                               $1,545.00

Notas:
- Tipo de cambio USD/HNL: 24.50
- Equivalente en Lempiras: L 36,787.50
- ISV: 15% sobre base gravada
- Comisión Stripe: 2.9% + $0.30
```

#### **Asiento 2: Registro de Costo de Venta**

```
Fecha: 02/03/2026
Concepto: Costo del Paquete "Paradise 5D/4N" - Reserva #RO-2026-0123

DEBE:
7101 - Costo Hospedaje (4 noches)           $600.00
7102 - Costo Tours                          $150.00
7103 - Costo Traslados                       $80.00
7104 - Costo Alimentos                      $120.00
                                           ──────────
Total DEBE (Costo de Venta):                $950.00

HABER:
1301 - Inventario Paquetes Turísticos       $950.00
                                           ──────────
Total HABER:                                $950.00

Notas:
- Margen Bruto: $1,343.48 - $950.00 = $393.48
- Margen %: 29.3%
```

#### **Asiento 3: Pago a Proveedor Hotel**

```
Fecha: 05/03/2026
Concepto: Pago Hotel Paradise - 10 habitaciones semana 10-17 marzo

DEBE:
3101 - Proveedores Hoteles                $6,000.00

HABER:
1111 - Banco Atlántida - CC               $5,940.00
8502 - Comisiones Bancarias                  $60.00
                                          ──────────
Total HABER:                              $6,000.00

Notas:
- Transferencia bancaria
- Comisión: 1% transferencias internacionales
- Factura Hotel: #HT-2026-0456
```

#### **Asiento 4: Registro Nómina Mensual**

```
Fecha: 28/02/2026
Concepto: Nómina de Febrero 2026

DEBE:
8201 - Sueldos y Salarios                $15,000.00
8205 - IHSS Patronal (7%)                  $1,050.00
8206 - RAP Patronal (2%)                     $300.00
                                          ──────────
Total DEBE:                               $16,350.00

HABER:
3201 - Sueldos por Pagar                 $12,750.00
3210 - IHSS por Pagar (8.5% empleado)     $1,275.00
3212 - Retención ISR Empleados              $225.00
3210 - IHSS Patronal por Pagar            $1,050.00
3211 - RAP Patronal por Pagar               $300.00
3211 - RAP Empleado por Pagar (1%)          $150.00
8502 - Comisión Transferencias              $600.00
                                          ──────────
Total HABER:                              $16,350.00

Notas:
- Empleados: 10
- Salario promedio: $1,500/mes
- IHSS: 7% patronal + 8.5% empleado = 15.5%
- RAP: 2% patronal + 1% empleado = 3%
```

#### **Asiento 5: Facturación SAR (ISV mensual)**

```
Fecha: 10/03/2026
Concepto: Declaración y Pago ISV Febrero 2026

DEBE:
3301 - ISV por Pagar                     $12,500.00

HABER:
1111 - Banco Atlántida                   $11,000.00
1401 - ISV por Recuperar (Crédito)        $1,500.00
                                          ──────────
Total HABER:                              $12,500.00

Notas:
- ISV cobrado en ventas: $12,500
- ISV pagado en compras: $1,500
- ISV neto a pagar: $11,000
- Declaración DEI-410 presentada
```

### **ESTADOS FINANCIEROS AUTOMÁTICOS**

#### **1. Estado de Resultados (P&L)**

```
ROATÁN EXPERIENCES S. DE R.L.
ESTADO DE RESULTADOS
Del 01 al 28 de Febrero 2026
(Cifras en USD)

INGRESOS OPERACIONALES
Venta de Paquetes Turísticos              $125,000.00
Venta de Servicios Individuales            $35,000.00
Comisiones Ganadas                          $8,000.00
Otros Ingresos Operacionales                $2,000.00
                                          ────────────
TOTAL INGRESOS                            $170,000.00

COSTO DE VENTAS
Costo Hospedaje                           ($55,000.00)
Costo Tours                               ($18,000.00)
Costo Traslados                            ($9,000.00)
Costo Alimentos                           ($13,000.00)
                                          ────────────
TOTAL COSTO DE VENTAS                     ($95,000.00)
                                          ────────────
UTILIDAD BRUTA                             $75,000.00
Margen Bruto: 44.1%

GASTOS OPERACIONALES
Gastos de Ventas
  - Publicidad y Marketing                 ($8,000.00)
  - Comisiones Tarjetas                    ($4,500.00)
  - Comisiones Agencias                    ($6,000.00)
Total Gastos de Ventas                    ($18,500.00)

Gastos Administrativos
  - Sueldos y Salarios                    ($15,000.00)
  - Prestaciones Laborales                 ($3,500.00)
  - Alquiler Oficina                       ($2,000.00)
  - Servicios Públicos                       ($800.00)
  - Material de Oficina                      ($300.00)
  - Honorarios Profesionales               ($1,500.00)
Total Gastos Administrativos              ($23,100.00)

Gastos de Tecnología
  - Hosting y Servidores                   ($1,200.00)
  - Licencias Software                       ($500.00)
  - Pasarelas de Pago                        ($850.00)
Total Gastos Tecnología                    ($2,550.00)

Depreciación y Amortización                ($1,200.00)
                                          ────────────
TOTAL GASTOS OPERACIONALES                ($45,350.00)
                                          ────────────
UTILIDAD OPERACIONAL                       $29,650.00
Margen Operacional: 17.4%

GASTOS FINANCIEROS
  - Intereses Bancarios                      ($300.00)
  - Comisiones Bancarias                     ($150.00)
                                          ────────────
TOTAL GASTOS FINANCIEROS                     ($450.00)

OTROS INGRESOS
  - Intereses Ganados                         $100.00
                                          ────────────
UTILIDAD ANTES DE IMPUESTOS                $29,300.00

IMPUESTOS
  - ISR (25% sobre utilidades)             ($7,325.00)
  - Aporte Solidario (5% sobre L100K+)       ($500.00)
                                          ────────────
TOTAL IMPUESTOS                            ($7,825.00)
                                          ────────────
UTILIDAD NETA DEL PERÍODO                  $21,475.00
                                          ════════════
Margen Neto: 12.6%
```

#### **2. Balance General (Estado de Situación Financiera)**

```
ROATÁN EXPERIENCES S. DE R.L.
BALANCE GENERAL
Al 28 de Febrero 2026
(Cifras en USD)

ACTIVOS
ACTIVO CORRIENTE
  Efectivo y Equivalentes
    - Caja General                            $2,000.00
    - Bancos                                 $45,000.00
    - Stripe pendiente                        $8,500.00
    - PayPal pendiente                        $3,200.00
  Total Efectivo                             $58,700.00

  Cuentas por Cobrar
    - Clientes                               $12,000.00
    - Agencias por Cobrar                     $8,500.00
    (-) Provisión Incobrables                  ($500.00)
  Total Cuentas por Cobrar                   $20,000.00

  Inventarios
    - Paquetes (Costo)                       $15,000.00
    - Vouchers Pre-comprados                  $5,000.00
  Total Inventarios                          $20,000.00

  Impuestos por Recuperar
    - ISV Crédito Fiscal                      $3,500.00

  Gastos Pagados por Anticipado               $2,800.00
                                            ────────────
TOTAL ACTIVO CORRIENTE                      $105,000.00

ACTIVO NO CORRIENTE
  Propiedad, Planta y Equipo
    - Vehículos                              $40,000.00
    - Mobiliario y Equipo                    $15,000.00
    - Equipo de Cómputo                       $8,000.00
    (-) Depreciación Acumulada              ($12,000.00)
  Total PP&E Neto                            $51,000.00

  Activos Intangibles
    - Software y Plataforma                  $25,000.00
    - Marca Comercial                         $5,000.00
    (-) Amortización Acumulada               ($3,000.00)
  Total Intangibles Neto                     $27,000.00
                                            ────────────
TOTAL ACTIVO NO CORRIENTE                    $78,000.00
                                            ────────────
TOTAL ACTIVOS                               $183,000.00
                                            ════════════

PASIVOS Y PATRIMONIO
PASIVO CORRIENTE
  Cuentas por Pagar
    - Proveedores Hoteles                    $18,000.00
    - Proveedores Tours                       $6,500.00
    - Proveedores Varios                      $3,200.00
  Total Cuentas por Pagar                    $27,700.00

  Obligaciones Laborales
    - Sueldos por Pagar                       $1,200.00
    - IHSS por Pagar                          $1,850.00
    - RAP por Pagar                             $450.00
  Total Obligaciones Laborales                $3,500.00

  Impuestos por Pagar
    - ISV por Pagar                           $8,200.00
    - ISR por Pagar                           $5,500.00
  Total Impuestos por Pagar                  $13,700.00

  Anticipos de Clientes                      $15,000.00

  Comisiones por Pagar                        $4,200.00
                                            ────────────
TOTAL PASIVO CORRIENTE                       $64,100.00

PASIVO NO CORRIENTE
  - Préstamo Bancario LP                     $30,000.00
                                            ────────────
TOTAL PASIVOS                                $94,100.00

PATRIMONIO
  - Capital Social                           $50,000.00
  - Reserva Legal                             $5,000.00
  - Utilidades Retenidas                     $12,425.00
  - Utilidad del Período                     $21,475.00
                                            ────────────
TOTAL PATRIMONIO                             $88,900.00
                                            ────────────
TOTAL PASIVO Y PATRIMONIO                   $183,000.00
                                            ════════════

INDICADORES:
- Razón Corriente: 1.64
- Capital de Trabajo: $40,900
- ROA (Return on Assets): 11.7%
- ROE (Return on Equity): 24.2%
```

#### **3. Flujo de Caja**

```
ROATÁN EXPERIENCES S. DE R.L.
ESTADO DE FLUJO DE EFECTIVO
Mes de Febrero 2026
(Cifras en USD)

FLUJO DE EFECTIVO DE ACTIVIDADES OPERACIONALES
  Utilidad Neta                              $21,475.00

  Ajustes por partidas que no afectan efectivo:
    + Depreciación                             $1,000.00
    + Amortización                               $200.00
    + Provisión Cuentas Incobrables              $100.00

  Cambios en Activos y Pasivos Operacionales:
    - Aumento Cuentas por Cobrar             ($3,000.00)
    - Aumento Inventarios                    ($2,500.00)
    + Aumento Cuentas por Pagar               $4,200.00
    + Aumento Impuestos por Pagar             $2,800.00
    + Aumento Anticipos Clientes              $5,000.00
                                            ────────────
EFECTIVO NETO DE ACTIVIDADES OPERACIONALES   $29,275.00

FLUJO DE EFECTIVO DE ACTIVIDADES DE INVERSIÓN
  - Compra de Equipo de Cómputo              ($2,000.00)
  - Desarrollo de Software                   ($3,500.00)
                                            ────────────
EFECTIVO NETO DE ACTIVIDADES DE INVERSIÓN    ($5,500.00)

FLUJO DE EFECTIVO DE ACTIVIDADES DE FINANCIAMIENTO
  - Pago de Préstamo Bancario                ($2,500.00)
  - Dividendos Pagados                       ($5,000.00)
                                            ────────────
EFECTIVO NETO DE ACTIVIDADES DE FINANCIAMIENTO ($7,500.00)
                                            ────────────
AUMENTO NETO EN EFECTIVO                     $16,275.00

EFECTIVO AL INICIO DEL PERÍODO               $42,425.00
                                            ────────────
EFECTIVO AL FINAL DEL PERÍODO                $58,700.00
                                            ════════════
```

### **ANÁLISIS DE RENTABILIDAD POR PAQUETE**

```
PAQUETE: "PARADISE 5D/4N"

COMPONENTES DE COSTO:
─────────────────────────────────────────────────────
Componente             Costo Unit.  Cantidad   Total
─────────────────────────────────────────────────────
Hotel Paradise 4*      $120/noche      4      $480.00
Tour Snorkel           $35/pax         1       $35.00
Tour West Bay          $25/pax         1       $25.00
Traslado Aeropuerto    $40/trayecto    2       $80.00
Desayuno Hotel         $8/día          4       $32.00
Almuerzo Beach         $15/día         2       $30.00
Cena Restaurante       $20/día         3       $60.00
Guía Turístico         $50/día         2      $100.00
Seguro Viajero         $15/pax         1       $15.00
Comisión Hotel (10%)   10% de $480            ($48.00)
─────────────────────────────────────────────────────
COSTO TOTAL DIRECTO                           $809.00
─────────────────────────────────────────────────────

GASTOS INDIRECTOS (Prorrateo):
Marketing (5%)                                 $40.45
Admin (3%)                                     $24.27
Tecnología (2%)                                $16.18
─────────────────────────────────────────────────────
COSTO TOTAL CON INDIRECTOS                    $889.90
─────────────────────────────────────────────────────

PRECIO DE VENTA:
Precio Base (Costo + 40% Margen)            $1,245.86
ISV 15%                                        $186.88
─────────────────────────────────────────────────────
PRECIO FINAL AL CLIENTE                     $1,432.74
(Redondeado a $1,433.00)
─────────────────────────────────────────────────────

ANÁLISIS DE RENTABILIDAD:
Ingreso por Venta (sin ISV)                 $1,245.86
Costo Total                                   ($889.90)
─────────────────────────────────────────────────────
UTILIDAD BRUTA                                $355.96
Margen Bruto: 28.6%

Comisión Tarjeta 3%                           ($43.00)
─────────────────────────────────────────────────────
UTILIDAD NETA POR PAQUETE                     $312.96
Margen Neto: 21.8%
─────────────────────────────────────────────────────

PUNTO DE EQUILIBRIO:
Costos Fijos Mensuales: $25,000
Contribución Marginal por Paquete: $355.96
Paquetes necesarios/mes: 71 unidades

OBJETIVO DE VENTAS:
Meta Utilidad Mensual: $20,000
Paquetes necesarios: 127 unidades
```

---

## 📋 NORMATIVAS ISO APLICABLES

### **ISO 9001:2015 - Sistema de Gestión de Calidad**

**Aplicación al Sistema:**

```
1. CONTEXTO DE LA ORGANIZACIÓN (Capítulo 4)
   ├─ 4.1 Comprensión de la Organización
   │  └─ Módulo implementado: Configuración > Información Empresa
   │
   ├─ 4.2 Necesidades de Partes Interesadas
   │  └─ CRM > Gestión de Stakeholders
   │     - Clientes
   │     - Proveedores
   │     - Empleados
   │     - Reguladores (SAR, ICT Honduras)
   │
   ├─ 4.3 Alcance del SGC
   │  └─ Documentado en: Manual de Calidad (PDF generado)
   │
   └─ 4.4 Sistema de Gestión de Calidad
      └─ Diagrama de procesos en Dashboard Admin

2. LIDERAZGO (Capítulo 5)
   ├─ 5.1 Compromiso de la Dirección
   │  └─ Objetivos de Calidad en Dashboard Ejecutivo
   │
   ├─ 5.2 Política de Calidad
   │  └─ Configuración > Políticas > Calidad
   │
   └─ 5.3 Roles y Responsabilidades
      └─ Gestión Usuarios > Roles con matriz RACI

3. PLANIFICACIÓN (Capítulo 6)
   ├─ 6.1 Gestión de Riesgos y Oportunidades
   │  └─ Módulo: Gestión de Riesgos
   │     - Identificación riesgos operacionales
   │     - Evaluación impacto/probabilidad
   │     - Planes de mitigación
   │     - Seguimiento
   │
   ├─ 6.2 Objetivos de Calidad
   │  └─ KPIs Configurables:
   │     - Satisfacción Cliente (NPS > 50)
   │     - Puntualidad Servicios (> 95%)
   │     - Tasa de Quejas (< 2%)
   │     - Resolución First Contact (> 80%)
   │
   └─ 6.3 Planificación de Cambios
      └─ Sistema de Change Management integrado

4. APOYO (Capítulo 7)
   ├─ 7.1 Recursos
   │  ├─ Gestión de Inventario (vehículos, personal)
   │  └─ Presupuesto anual (Módulo Financiero)
   │
   ├─ 7.2 Competencia
   │  └─ Módulo: Gestión de Personal
   │     - Capacitaciones registradas
   │     - Certificaciones
   │     - Evaluaciones de desempeño
   │
   ├─ 7.3 Toma de Conciencia
   │  └─ Sistema de Comunicaciones Internas
   │
   ├─ 7.4 Comunicación
   │  └─ Matriz de Comunicación
   │     - Interna: Slack integration
   │     - Externa: CRM
   │
   └─ 7.5 Información Documentada
      ├─ Gestor Documental
      ├─ Control de Versiones
      ├─ Procedimientos Operativos Estándar (SOP)
      └─ Formatos y Plantillas

5. OPERACIÓN (Capítulo 8)
   ├─ 8.1 Planificación y Control Operacional
   │  └─ Calendario Operativo
   │     - Planificación de servicios
   │     - Asignación de recursos
   │     - Control de ejecución
   │
   ├─ 8.2 Requisitos del Cliente
   │  ├─ Formulario de Reserva (captura requisitos)
   │  ├─ Confirmación automática
   │  └─ Gestión de cambios
   │
   ├─ 8.3 Diseño y Desarrollo de Servicios
   │  └─ Módulo: Creación de Paquetes
   │     - Diseño de itinerarios
   │     - Validación de factibilidad
   │     - Pruebas piloto
   │     - Aprobación
   │
   ├─ 8.4 Control de Proveedores
   │  └─ Módulo: Gestión de Proveedores
   │     - Evaluación inicial
   │     - Auditorías periódicas
   │     - Scorecard de desempeño
   │     - Re-evaluación anual
   │
   ├─ 8.5 Producción y Prestación del Servicio
   │  ├─ Ejecución de Servicios (App Operativa)
   │  ├─ Check-in/Check-out digital
   │  ├─ Trazabilidad completa
   │  └─ Instrucciones de trabajo
   │
   ├─ 8.6 Liberación de Productos/Servicios
   │  └─ Checklist pre-servicio automático
   │
   └─ 8.7 Control de Salidas No Conformes
      └─ Módulo: Gestión de Incidencias
         - Registro
         - Clasificación
         - Acción inmediata
         - Análisis de causa raíz
         - Acción correctiva
         - Verificación

6. EVALUACIÓN DEL DESEMPEÑO (Capítulo 9)
   ├─ 9.1 Seguimiento, Medición, Análisis
   │  └─ Dashboard de KPIs en tiempo real
   │     - Calidad de servicio
   │     - Satisfacción cliente
   │     - Eficiencia operacional
   │     - Desempeño financiero
   │
   ├─ 9.2 Auditoría Interna
   │  └─ Módulo: Auditorías
   │     - Plan anual de auditorías
   │     - Checklists ISO 9001
   │     - Hallazgos y No Conformidades
   │     - Planes de acción
   │     - Seguimiento
   │
   └─ 9.3 Revisión por la Dirección
      └─ Reporte Trimestral Ejecutivo
         - Resultados auditorías
         - Satisfacción cliente
         - Objetivos de calidad
         - No conformidades
         - Oportunidades de mejora

7. MEJORA (Capítulo 10)
   ├─ 10.1 Generalidades
   │  └─ Cultura de Mejora Continua
   │
   ├─ 10.2 No Conformidad y Acción Correctiva
   │  └─ Workflow automatizado:
   │     1. Detección (incidencia, auditoría, queja)
   │     2. Registro en sistema
   │     3. Evaluación y clasificación
   │     4. Análisis de causa raíz (5 Porqués, Ishikawa)
   │     5. Acción correctiva definida
   │     6. Responsable asignado
   │     7. Implementación
   │     8. Verificación de eficacia
   │     9. Cierre
   │
   └─ 10.3 Mejora Continua
      └─ Sistema de Sugerencias
         - Buzón de ideas
         - Evaluación por comité
         - Implementación prioritaria
         - Reconocimiento
```

### **ISO 27001:2022 - Seguridad de la Información**

**Controles Implementados:**

```
A.5 CONTROLES ORGANIZACIONALES
├─ A.5.1 Políticas de Seguridad
│  └─ Documento: Política de Seguridad de la Información
│     - Clasificación de datos
│     - Uso aceptable
│     - BYOD policy
│
├─ A.5.2 Roles y Responsabilidades
│  └─ RACI Matrix de Seguridad
│     - CISO (Chief Information Security Officer)
│     - Admin de Sistemas
│     - DPO (Data Protection Officer)
│
└─ A.5.3 Segregación de Funciones
   └─ Control de Acceso Basado en Roles (RBAC)

A.8 GESTIÓN DE ACTIVOS
├─ A.8.1 Inventario de Activos
│  └─ Registro automatizado:
│     - Servidores
│     - Bases de datos
│     - Aplicaciones
│     - Dispositivos
│
├─ A.8.2 Propiedad de Activos
│  └─ Asignación de responsables
│
└─ A.8.3 Uso Aceptable
   └─ Políticas de uso de recursos

A.9 CONTROL DE ACCESO
├─ A.9.1 Autenticación
│  ├─ Multi-Factor Authentication (MFA) obligatorio
│  ├─ Complejidad de contraseñas
│  ├─ Rotación cada 90 días
│  └─ Bloqueo después de 5 intentos fallidos
│
├─ A.9.2 Gestión de Accesos
│  ├─ Provisionamiento automático
│  ├─ Revisión trimestral de permisos
│  └─ Revocación inmediata al salir
│
└─ A.9.3 Gestión de Contraseñas
   └─ Hashing con bcrypt (cost factor 12)

A.10 CRIPTOGRAFÍA
├─ A.10.1 Controles Criptográficos
│  ├─ Datos en tránsito: TLS 1.3
│  ├─ Datos en reposo: AES-256
│  ├─ Tarjetas de crédito: Tokenización
│  └─ Claves rotadas anualmente
│
└─ A.10.2 Firmas Digitales
   └─ Facturas SAR: SHA-256 con RSA

A.12 SEGURIDAD EN LAS OPERACIONES
├─ A.12.1 Procedimientos Operacionales
│  └─ SOPs documentados
│
├─ A.12.2 Protección contra Malware
│  ├─ Antivirus en servidores
│  └─ Escaneo de uploads
│
├─ A.12.3 Respaldo de Información
│  ├─ Backups automáticos diarios
│  ├─ Retenión: 30 días
│  ├─ Prueba de restauración mensual
│  └─ Backups geográficamente distribuidos
│
├─ A.12.4 Logging y Monitoreo
│  ├─ Logs centralizados (ELK)
│  ├─ Retención: 1 año
│  ├─ Alertas en tiempo real
│  └─ SIEM (Security Information Event Management)
│
└─ A.12.6 Gestión de Vulnerabilidades
   ├─ Escaneo semanal (Nessus, OpenVAS)
   ├─ Parches críticos < 7 días
   └─ Pentesting anual

A.13 SEGURIDAD EN LAS COMUNICACIONES
├─ A.13.1 Seguridad de Redes
│  ├─ Firewall (AWS Security Groups)
│  ├─ WAF (Web Application Firewall)
│  ├─ IDS/IPS (Intrusion Detection/Prevention)
│  └─ VPN para acceso remoto
│
└─ A.13.2 Transferencia de Información
   ├─ HTTPS obligatorio
   ├─ SFTP para archivos
   └─ Cifrado end-to-end en WhatsApp

A.14 DESARROLLO Y MANTENIMIENTO DE SISTEMAS
├─ A.14.1 Requisitos de Seguridad
│  └─ Security by Design
│
├─ A.14.2 Seguridad en Desarrollo
│  ├─ Linting de seguridad (Bandit, ESLint)
│  ├─ SAST (Static Analysis Security Testing)
│  ├─ Dependency scanning (Snyk)
│  └─ Code review obligatorio
│
└─ A.14.3 Datos de Prueba
   └─ Anonimización de datos productivos

A.16 GESTIÓN DE INCIDENTES
└─ Plan de Respuesta a Incidentes
   1. Detección (SIEM, alertas)
   2. Clasificación (Crítico/Alto/Medio/Bajo)
   3. Contención
   4. Erradicación
   5. Recuperación
   6. Lecciones aprendidas

A.17 CONTINUIDAD DEL NEGOCIO
├─ BCP (Business Continuity Plan)
│  ├─ RTO (Recovery Time Objective): 4 horas
│  ├─ RPO (Recovery Point Objective): 1 hora
│  └─ Plan probado semestralmente
│
└─ DRP (Disaster Recovery Plan)
   ├─ Infraestructura en multi-AZ (AWS)
   ├─ Failover automático
   └─ Backups geográficamente distribuidos
```

### **ISO 22301:2019 - Continuidad del Negocio**

```
ANÁLISIS DE IMPACTO AL NEGOCIO (BIA)

PROCESOS CRÍTICOS:
┌────────────────────┬──────┬──────┬─────────────────┐
│ Proceso            │ RTO  │ RPO  │ Impacto         │
├────────────────────┼──────┼──────┼─────────────────┤
│ Reservas Online    │ 2h   │ 15m  │ Muy Alto        │
│ Pagos              │ 1h   │ 5m   │ Crítico         │
│ Operaciones Día    │ 4h   │ 1h   │ Alto            │
│ CRM                │ 8h   │ 4h   │ Medio           │
│ Reportes           │ 24h  │ 24h  │ Bajo            │
└────────────────────┴──────┴──────┴─────────────────┘

ESTRATEGIAS DE CONTINUIDAD:
1. Infraestructura redundante (multi-AZ)
2. Balanceo de carga automático
3. Base de datos con réplicas síncronas
4. Proceso manual de respaldo (formularios papel)
5. Comunicaciones alternativas (WhatsApp, SMS)
6. Trabajo remoto para staff crítico
```

### **PCI DSS (Payment Card Industry Data Security Standard)**

```
REQUISITO 1: Firewall
✓ AWS Security Groups configurados
✓ Reglas restrictivas (whitelist)
✓ DMZ para servidores web

REQUISITO 2: Contraseñas por Defecto
✓ Sin contraseñas default
✓ Hardening de sistemas

REQUISITO 3: Protección de Datos de Tarjeta
✓ Tokenización (no almacenamos datos de tarjeta)
✓ PCI Level 1 Service Provider (Stripe)
✓ Logs no contienen PANs

REQUISITO 4: Cifrado en Transmisión
✓ TLS 1.3 obligatorio
✓ Certificados válidos (Let's Encrypt)

REQUISITO 5: Antivirus
✓ ClamAV en servidores
✓ Escaneo de uploads

REQUISITO 6: Desarrollo Seguro
✓ OWASP Top 10 mitigado
✓ Validación de inputs
✓ Sanitización de outputs
✓ CSRF tokens
✓ Prepared statements (SQL Injection)

REQUISITO 7: Acceso Restringido
✓ Principio de menor privilegio
✓ RBAC implementado

REQUISITO 8: Autenticación
✓ MFA para admin
✓ Contraseñas complejas

REQUISITO 9: Acceso Físico
✓ Servidores en AWS (físicamente seguro)
✓ Oficina con acceso controlado

REQUISITO 10: Logging
✓ Todos los accesos loggeados
✓ Retención 1 año
✓ Logs inmutables

REQUISITO 11: Testing de Seguridad
✓ Vulnerability scans trimestrales
✓ Pentesting anual
✓ WAF activo

REQUISITO 12: Política de Seguridad
✓ Política documentada
✓ Capacitación anual
✓ Incident response plan
```

### **GDPR / Ley de Protección de Datos (Honduras)**

```
PRINCIPIOS IMPLEMENTADOS:

1. LICITUD Y TRANSPARENCIA
   ├─ Consentimiento explícito al registro
   ├─ Política de Privacidad clara
   └─ Aviso de cookies

2. LIMITACIÓN DE LA FINALIDAD
   └─ Datos usados solo para servicios contratados

3. MINIMIZACIÓN DE DATOS
   └─ Solo se recopila lo necesario

4. EXACTITUD
   ├─ Cliente puede actualizar sus datos
   └─ Verificación de email/teléfono

5. LIMITACIÓN DEL PLAZO
   ├─ Datos inactivos > 5 años: anonimizados
   └─ Derecho al olvido implementado

6. INTEGRIDAD Y CONFIDENCIALIDAD
   ├─ Cifrado en reposo y tránsito
   ├─ Control de acceso estricto
   └─ Auditorías regulares

DERECHOS DEL TITULAR:
├─ Acceso: Portal "Mis Datos"
├─ Rectificación: Edición de perfil
├─ Supresión: Botón "Eliminar mi cuenta"
├─ Portabilidad: Exportar datos (JSON/CSV)
├─ Oposición: Opt-out de marketing
└─ Limitación: Pausar procesamiento

REGISTRO DE ACTIVIDADES:
- Qué datos se procesan
- Para qué finalidad
- Quién tiene acceso
- Cuánto tiempo se retienen
- Medidas de seguridad

DPO (Data Protection Officer):
- Contacto: dpo@roatanexp.com
- Supervisa cumplimiento
- Punto de contacto con autoridad
```

---

## 💰 ANÁLISIS DE COSTOS Y LÍNEA DE GANANCIAS

### **ESTRUCTURA DE COSTOS DETALLADA**

```
COSTOS FIJOS MENSUALES (No dependen del volumen de ventas)
─────────────────────────────────────────────────────────
PERSONAL:
- Gerente General (1)                      $3,000.00
- Contador (1)                             $1,500.00
- Vendedores (2 × $1,200)                  $2,400.00
- Coordinador Operaciones (1)              $1,800.00
- Soporte al Cliente (2 × $1,000)          $2,000.00
- Desarrollador/IT (1)                     $2,000.00
  Subtotal Salarios                       $12,700.00

  Cargas Sociales:
  - IHSS 7%                                   $889.00
  - RAP 2%                                    $254.00
  - Provisión 13° mes (8.33%)               $1,057.91
  - Provisión 14° mes (8.33%)               $1,057.91
  - Provisión Vacaciones (4.17%)              $529.59
  Total Personal                           $16,488.41

INFRAESTRUCTURA:
- Alquiler Oficina                         $2,000.00
- Servicios Públicos                         $600.00
- Internet Empresarial                       $150.00
- Telefonía                                  $200.00
  Total Infraestructura                    $2,950.00

TECNOLOGÍA:
- AWS (Hosting, servidores)                $1,200.00
- Licencias Software (SAP, Office, etc.)     $500.00
- Mantenimiento Plataforma                   $800.00
- Backup y Seguridad                         $300.00
- Dominios y SSL                              $50.00
  Total Tecnología                         $2,850.00

SERVICIOS PROFESIONALES:
- Servicios Contables Externos               $400.00
- Servicios Legales                          $300.00
- Seguros (RC, Vehículos)                    $600.00
  Total Servicios Profesionales            $1,300.00

ADMINISTRATIVOS:
- Material de Oficina                        $200.00
- Depreciación Equipo                        $800.00
- Amortización Software                      $300.00
- Varios                                     $150.00
  Total Administrativos                    $1,450.00

MARKETING FIJO:
- Mantenimiento Redes Sociales               $500.00
- SEO/SEM Base                               $400.00
  Total Marketing Fijo                       $900.00
─────────────────────────────────────────────────────────
TOTAL COSTOS FIJOS MENSUALES              $25,938.41
═════════════════════════════════════════════════════════

COSTOS VARIABLES (Por cada paquete vendido)
─────────────────────────────────────────────────────────
COSTOS DIRECTOS:
- Hospedaje (promedio)                       $480.00
- Tours (promedio)                            $60.00
- Traslados                                   $80.00
- Alimentos                                  $120.00
- Guía                                       $100.00
- Seguro                                      $15.00
  Subtotal Costo Directo                    $855.00

COMISIONES:
- Comisión Hotel (10% de $480)               ($48.00)
- Comisión Tarjeta (3% del precio)            $43.00
- Comisión Vendedor (2% del precio)           $28.60
  Total Comisiones Netas                     $23.60

MARKETING VARIABLE:
- Google Ads / Facebook Ads (5%)              $71.50

─────────────────────────────────────────────────────────
COSTO VARIABLE TOTAL POR PAQUETE            $950.10
═════════════════════════════════════════════════════════

ANÁLISIS DE CONTRIBUCIÓN MARGINAL:
─────────────────────────────────────────────────────────
Precio Promedio de Venta (sin ISV)        $1,430.00
(-) Costo Variable por Paquete              ($950.10)
─────────────────────────────────────────────────────────
CONTRIBUCIÓN MARGINAL                        $479.90
Margen de Contribución: 33.6%
═════════════════════════════════════════════════════════
```

### **PUNTO DE EQUILIBRIO**

```
CÁLCULO PUNTO DE EQUILIBRIO (Break-Even Point)

Fórmula: PE = Costos Fijos / Contribución Marginal Unitaria

PE = $25,938.41 / $479.90
PE = 54.04 paquetes/mes
═════════════════════════════════════════════════════════

ANÁLISIS:
- Necesitamos vender mínimo 55 paquetes al mes para no perder
- Días laborables: 22
- Venta diaria necesaria: 2.5 paquetes/día

VALIDACIÓN:
Ingresos en PE: 55 × $1,430 = $78,650.00
Costos Variables: 55 × $950.10 = $52,255.50
Costos Fijos: $25,938.41
Total Costos: $78,193.91
Utilidad: ~$456 (redondeado a 0)
```

### **PROYECCIÓN DE UTILIDADES POR VOLUMEN**

```
┌──────────┬────────────┬──────────────┬──────────────┬─────────────┬──────────────┐
│ Paquetes │  Ingresos  │  Costos Var  │  Costos Fij  │  Utilidad   │  Margen %    │
├──────────┼────────────┼──────────────┼──────────────┼─────────────┼──────────────┤
│   30     │  $42,900   │  $28,503     │  $25,938     │  ($11,541)  │   -26.9%     │
│   50     │  $71,500   │  $47,505     │  $25,938     │  ($1,943)   │    -2.7%     │
│   55 ✓   │  $78,650   │  $52,256     │  $25,938     │    $456     │     0.6%     │
│   75     │ $107,250   │  $71,258     │  $25,938     │  $10,054    │     9.4%     │
│  100     │ $143,000   │  $95,010     │  $25,938     │  $22,052    │    15.4%     │
│  125     │ $178,750   │ $118,763     │  $25,938     │  $34,049    │    19.1%     │
│  150     │ $214,500   │ $142,515     │  $25,938     │  $46,047    │    21.5%     │
│  200     │ $286,000   │ $190,020     │  $25,938     │  $70,042    │    24.5%     │
│  250     │ $357,500   │ $237,525     │  $25,938     │  $94,037    │    26.3%     │
└──────────┴────────────┴──────────────┴──────────────┴─────────────┴──────────────┘

GRÁFICA CONCEPTUAL:

    Utilidad ($)                     ╱
       ▲                           ╱
       │                         ╱
 $100K │                       ╱
       │                     ╱
  $50K │                   ╱
       │                 ╱
     0 │───────────────╱────────────
       │             ╱ │
 -$50K │           ╱   │
       │         ╱     │
       └────────┴──────┴────────────► Paquetes
            50  55    100   150
               (Punto de Equilibrio)
```

### **MODELO DE PRECIOS DINÁMICO**

```python
def calcular_precio_dinamico(paquete, fecha, num_personas, dias_antelacion):
    """
    Algoritmo de Yield Management para optimizar precios
    """

    # Precio base
    precio_base = paquete.costo_total * (1 + MARGEN_TARGET)

    # Factor 1: Temporada
    if es_temporada_alta(fecha):
        factor_temporada = 1.25  # +25%
    elif es_temporada_media(fecha):
        factor_temporada = 1.10  # +10%
    else:
        factor_temporada = 0.95  # -5%

    # Factor 2: Ocupación actual
    ocupacion = obtener_ocupacion_proyectada(fecha)
    if ocupacion > 0.90:
        factor_ocupacion = 1.20  # +20% (casi lleno)
    elif ocupacion > 0.70:
        factor_ocupacion = 1.10  # +10%
    elif ocupacion < 0.30:
        factor_ocupacion = 0.85  # -15% (promover ventas)
    else:
        factor_ocupacion = 1.00

    # Factor 3: Antelación de compra
    if dias_antelacion > 60:
        factor_antelacion = 0.90  # -10% (early bird)
    elif dias_antelacion < 7:
        factor_antelacion = 1.15  # +15% (last minute premium)
    else:
        factor_antelacion = 1.00

    # Factor 4: Tamaño de grupo
    if num_personas >= 10:
        factor_grupo = 0.85  # -15% (descuento grupo)
    elif num_personas >= 6:
        factor_grupo = 0.92  # -8%
    else:
        factor_grupo = 1.00

    # Factor 5: Día de la semana
    if fecha.weekday() in [4, 5]:  # Viernes, Sábado
        factor_dia = 1.10  # +10%
    else:
        factor_dia = 1.00

    # Cálculo final
    precio_dinamico = (precio_base *
                      factor_temporada *
                      factor_ocupacion *
                      factor_antelacion *
                      factor_grupo *
                      factor_dia)

    # Límites de seguridad
    precio_minimo = paquete.costo_total * 1.15  # Nunca < 15% margen
    precio_maximo = precio_base * 1.50          # Nunca > 50% markup

    precio_final = max(precio_minimo, min(precio_dinamico, precio_maximo))

    # Redondeo psicológico
    precio_final = redondear_precio(precio_final)  # $1,299.99

    return precio_final


# EJEMPLO DE APLICACIÓN:
#
# Paquete "Paradise 5D/4N"
# Costo: $950
# Precio Base: $950 × 1.40 = $1,330
#
# Escenario 1: Temporada Alta, 45 días de antelación, 2 personas
# = $1,330 × 1.25 × 1.00 × 1.00 × 1.00 × 1.00 = $1,662.50
# Redondeado: $1,659.00
#
# Escenario 2: Temporada Baja, 90 días antelación, 8 personas
# = $1,330 × 0.95 × 0.85 × 0.90 × 0.92 × 1.00 = $894.15
# Ajuste al mínimo: $1,092.50 (no puede ser < costo × 1.15)
# Redondeado: $1,099.00
```

### **ANÁLISIS DE RENTABILIDAD POR CANAL DE VENTA**

```
┌─────────────────────┬──────────┬────────────┬─────────────┬────────────┐
│ Canal               │ % Ventas │ Comisión % │ Costo Adq.  │ Margen Net │
├─────────────────────┼──────────┼────────────┼─────────────┼────────────┤
│ Directo Web         │   45%    │    3.0%    │   $43.00    │   30.6%    │
│ App Móvil           │   25%    │    3.0%    │   $43.00    │   30.6%    │
│ Redes Sociales      │   15%    │    0%      │   $65.00    │   29.0%    │
│ Google Ads          │   10%    │    0%      │   $120.00   │   25.2%    │
│ Agencias (B2B)      │    3%    │   15.0%    │   $214.50   │   18.6%    │
│ Booking.com         │    2%    │   18.0%    │   $257.40   │   15.0%    │
└─────────────────────┴──────────┴────────────┴─────────────┴────────────┘

ESTRATEGIA:
1. Promover canales directos (mejor margen)
2. Invertir en SEO para reducir dependencia de Google Ads
3. Programa de referidos para clientes existentes
4. Limitar distribución en OTAs (Booking, Expedia) a 10% máximo
```

### **PROYECCIÓN FINANCIERA 12 MESES**

```
AÑO 1 - PROYECCIÓN CONSERVADORA
═════════════════════════════════════════════════════════

Supuestos:
- Inicio con 40 paquetes/mes
- Crecimiento: 10% mensual hasta mes 6, luego 5%
- Precio promedio: $1,430 (sin ISV)
- Estacionalidad considerada

┌────────┬──────────┬────────────┬──────────────┬──────────────┬─────────────┐
│  Mes   │ Paquetes │  Ingresos  │  Costos Var  │  Costos Fij  │  Utilidad   │
├────────┼──────────┼────────────┼──────────────┼──────────────┼─────────────┤
│ Ene    │    40    │  $57,200   │  $38,004     │  $25,938     │  ($6,742)   │
│ Feb    │    44    │  $62,920   │  $41,804     │  $25,938     │  ($4,822)   │
│ Mar    │    48    │  $68,640   │  $45,605     │  $25,938     │  ($2,903)   │
│ Abr    │    53    │  $75,790   │  $50,355     │  $25,938     │   ($503)    │
│ May    │    58    │  $82,940   │  $55,106     │  $25,938     │   $1,896    │
│ Jun    │    64    │  $91,520   │  $60,806     │  $25,938     │   $4,776    │
│ Jul    │    67    │  $95,810   │  $63,657     │  $25,938     │   $6,215    │
│ Ago    │    70    │ $100,100   │  $66,507     │  $25,938     │   $7,655    │
│ Sep    │    74    │ $105,820   │  $70,307     │  $25,938     │   $9,575    │
│ Oct    │    77    │ $110,110   │  $73,158     │  $25,938     │  $11,014    │
│ Nov    │    81    │ $115,830   │  $76,958     │  $25,938     │  $12,934    │
│ Dic    │    85    │ $121,550   │  $80,759     │  $25,938     │  $14,853    │
├────────┼──────────┼────────────┼──────────────┼──────────────┼─────────────┤
│ TOTAL  │   761    │$1,088,230  │  $722,965    │ $311,261     │  $54,004    │
└────────┴──────────┴────────────┴──────────────┴──────────────┴─────────────┘

RESUMEN AÑO 1:
- Ingresos Totales: $1,088,230
- Costos Totales: $1,034,226
- Utilidad Neta: $54,004
- Margen Neto Anual: 5.0%
- ROI: 108% (inversión inicial $50K)
- Break-even alcanzado: Mes 4

INVERSIÓN INICIAL REQUERIDA:
- Desarrollo de Software: $35,000
- Capital de Trabajo: $15,000
- Marketing Lanzamiento: $5,000
- Legal y Permisos: $3,000
- Equipamiento: $7,000
TOTAL: $65,000
```

### **DASHBOARD FINANCIERO - KPIs CLAVE**

```
╔══════════════════════════════════════════════════════╗
║         DASHBOARD FINANCIERO - TIEMPO REAL           ║
╚══════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────┐
│ MES ACTUAL (Marzo 2026)                             │
├─────────────────────────────────────────────────────┤
│ ► Ingresos MTD        $45,320    [████████░░] 66%   │
│ ► Meta Mensual        $68,640    objetivo           │
│ ► Paquetes Vendidos   32         de 48 meta         │
│ ► Tasa Conversión     3.2%       ▲ 0.5% vs mes ant. │
│ ► Ticket Promedio     $1,416     ▼ $14 vs promedio  │
│                                                      │
│ ► Costos Variables    $30,403    [█████████░] 66%   │
│ ► Costos Fijos        $25,938    [██████████] 100%  │
│ ► Utilidad MTD        ($10,921)  ⚠️  Debajo meta    │
│                                                      │
│ ► Cash Flow           $18,450    ✓ Positivo         │
│ ► Cuentas x Cobrar    $8,200     ⏱️  Promedio 12d   │
│ ► Cuentas x Pagar     $12,500    ⏱️  Promedio 28d   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ MÉTRICAS DE RENTABILIDAD                            │
├─────────────────────────────────────────────────────┤
│ Margen Bruto          45.2%      ▲ 1.1%             │
│ Margen Operacional    14.3%      ▲ 2.3%             │
│ Margen Neto           11.8%      ▲ 1.8%             │
│ ROA                   9.5%                           │
│ ROE                   18.2%                          │
│ EBITDA               $32,150                         │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ ANÁLISIS POR PRODUCTO (Top 5)                       │
├──────────────────┬──────┬──────────┬────────┬───────┤
│ Paquete          │ Vtas │ Ingresos │ Margen │ %Mix  │
├──────────────────┼──────┼──────────┼────────┼───────┤
│ Paradise 5D/4N   │  18  │ $25,740  │  28.5% │  45%  │
│ Diving 3D/2N     │  12  │ $14,280  │  32.1% │  28%  │
│ Family Fun 7D    │   8  │ $16,800  │  25.8% │  21%  │
│ Romantic Escape  │   5  │  $8,950  │  31.2% │  13%  │
│ Adventure Pack   │   3  │  $5,850  │  29.0% │   9%  │
└──────────────────┴──────┴──────────┴────────┴───────┘

┌─────────────────────────────────────────────────────┐
│ ALERTAS Y OPORTUNIDADES                             │
├─────────────────────────────────────────────────────┤
│ 🔴 Ocupación Abril: 45% (Meta: 70%)                 │
│    → Acción: Lanzar campaña promocional             │
│                                                      │
│ 🟡 Paquete "Family Fun" margen bajo (25.8%)         │
│    → Revisar costos o aumentar precio               │
│                                                      │
│ 🟢 NPS Mes: 72 (Excelente)                          │
│    → Solicitar reviews en Google/TripAdvisor        │
│                                                      │
│ 🔴 CxC > 30 días: $3,200 (5 clientes)               │
│    → Iniciar gestión de cobranza                    │
└─────────────────────────────────────────────────────┘
```

---
*Documento de Referencia Técnica - Plataforma de Experiencias Roatán.*
