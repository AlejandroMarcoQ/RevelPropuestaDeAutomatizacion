# Revel Renting – Estrategia de Calidad y Automatización

---

## Índice

1. [Contexto del Proyecto](#1-contexto-del-proyecto)
2. [Situación Actual](#2-situación-actual)
3. [Modelo Operativo de Calidad](#3-modelo-operativo-de-calidad)
4. [Estrategia de Automatización – Web](#4-estrategia-de-automatización--web)
   - [4.1 Pruebas Funcionales](#41-pruebas-funcionales)
   - [4.2 API Testing](#42-api-testing)
   - [4.3 Integración en CI/CD](#43-integración-en-cicd)
5. [Estrategia de Automatización – Mobile](#5-estrategia-de-automatización--mobile)
6. [Arquitectura del Proyecto](#6-arquitectura-del-proyecto)
7. [Decisiones Técnicas](#7-decisiones-técnicas)
8. [Instalación](#8-instalación)
9. [Ejecución](#9-ejecución)
   - [9.1 Desde interfaz](#91-desde-interfaz)
   - [9.2 Desde consola](#92-desde-consola)
   - [9.3 Por entorno](#93-por-entorno)

---

## 1. Contexto del Proyecto

Revel Renting es una plataforma de e-commerce 100% online especializada en la contratación de renting de vehículos. Su modelo de negocio se basa en la captación y contratación digital, por lo que todos los clientes provienen de un proceso de contratación a través de la web. El perfil de usuario objetivo es tecnológicamente activo: familiarizado con entornos digitales, el pago online y la navegación fluida en múltiples plataformas.

La plataforma se divide en dos áreas diferenciadas:

- **Área pública (sin login):** orientada íntegramente a la contratación. El catálogo de vehículos, precios y condiciones es el elemento central, y todos los elementos navegables dirigen al usuario hacia el inicio de una contratación y la creación de perfil.
- **Área privada (con login):** accesible una vez formalizado un contrato. Permite al cliente consultar las características del producto contratado, el estado de cuotas, la facturación y realizar gestiones asociadas al contrato.

---

## 2. Situación Actual

La plataforma web cuenta con un desarrollo considerable, aunque hasta la fecha no existe una estrategia de automatización definida ni una cobertura de test que lo respalde.

Tras la reunión inicial con Beatriz, se establece el encargo de construir dicha estrategia desde cero, con especial énfasis en reducir la carga del equipo de QA Manual. El área de calidad tomará como punto de partida la cobertura progresiva de los flujos críticos de la plataforma, priorizando aquellos de mayor impacto para el negocio y el usuario.

---

## 3. Modelo Operativo de Calidad

La estrategia de calidad se articula en torno a dos equipos complementarios: automatización y QA Manual. La automatización cubre los flujos repetibles y estables, liberando al equipo de QA Manual para focalizarse en actividades de mayor valor añadido:

- **Testing manual** de flujos y funcionalidades no automatizables.
- **Pruebas exploratorias (monkey testing):** especialmente relevantes dado el perfil del usuario objetivo, que navega con fluidez y hace clic en múltiples puntos de la interfaz.
- **Detección, reporte y seguimiento de bugs.** Los casos resueltos serán candidatos a incorporarse a las baterías automatizadas existentes.

---

## 4. Estrategia de Automatización – Web

### 4.1 Pruebas Funcionales

La propuesta de automatización funcional se estructura en tres partes:

#### Batería de regresión
Cobertura de los flujos principales de la plataforma para garantizar la estabilidad mínima ante nuevos desarrollos. Se ejecuta ante cualquier integración de código relevante, con el objetivo de detectar errores introducidos por cambios recientes. Cubre los flujos end-to-end de mayor criticidad: proceso completo de contratación, validación de documentación y firma de contrato, flujos de pago, acceso y gestión del área privada — incluyendo modificación de datos personales, descarga de facturas y consulta del estado de cuotas —, y consulta del catálogo.

#### Smoke tests
Validación rápida de los flujos y funcionalidades críticas de la plataforma tras cada despliegue en entorno de pruebas o producción. Su objetivo es detectar de forma temprana bloqueos o fallos graves que impidan el uso básico de la plataforma, cubriendo los puntos de entrada principales: acceso al catálogo, inicio del proceso de contratación y acceso al área privada.

#### Plan de pruebas continuo
Ejecución en paralelo al ciclo de desarrollo, con el objetivo de mantener la cobertura actualizada ante cada nueva funcionalidad entregada. Se activa conforme el equipo de desarrollo entrega nuevas funcionalidades, incorporando casos de prueba definidos a partir de los criterios de aceptación de cada historia de usuario. Los nuevos casos se integran progresivamente en las baterías existentes, garantizando que la cobertura crece de forma sostenida junto con la plataforma.

Lo descrito en los puntos anteriores constituye la propuesta para una fase inicial de automatización funcional. A posteriori, se contempla la incorporación de implementaciones adicionales orientadas a flujos automatizables más específicos, organizables en categorías concretas según la naturaleza de los desarrollos. Esto permitiría disponer de baterías de pruebas más detalladas y optimizadas, tanto en tiempo de ejecución como en cobertura, adaptándose de forma más eficiente a las necesidades del proyecto en cada momento.

---

### 4.2 API Testing

Como complemento a las pruebas funcionales, se propone el uso de **Cypress** o **Playwright** para la ejecución de pruebas de API. Esta capa cubrirá:

- Validación de los endpoints críticos de la plataforma
- Contratos entre servicios
- Integridad de las respuestas
- Comportamiento ante situaciones de error

Su incorporación permitirá detectar fallos en la capa de integración de forma independiente a la interfaz, aportando una cobertura más completa y robusta al conjunto de la estrategia de calidad.

---

### 4.3 Integración en CI/CD

A medio plazo, se plantea la integración de las baterías automatizadas en el pipeline de CI/CD. El criterio de ejecución se definirá en función del tipo de aportación de código al repositorio. Se contemplan los siguientes casos:

- **Hotfix:** ejecución de smoke tests para verificar que la corrección no introduce nuevos fallos en los flujos críticos.
- **Nuevas funcionalidades:** ejecución de la batería de regresión completa, junto con los casos de prueba asociados a la nueva funcionalidad incorporada.
- **Integración con sistemas de terceros:** ejecución de pruebas de regresión y API testing para validar la correcta comunicación entre sistemas.
- **Releases:** ejecución completa de la batería automatizada — smoke tests, regresión y casos de prueba de bugs resueltos previamente incorporados — previa a la integración en el entorno de producción.

---

## 5. Estrategia de Automatización – Mobile

Como línea de desarrollo futura, el proyecto contempla extender la cobertura de automatización al canal mobile. Este canal está orientado a clientes con contrato activo, cuya principal necesidad es la estabilidad y fluidez en el uso de la aplicación. Para ello, se propone el uso de **Appium** como herramienta de automatización, centrando las pruebas en los recorridos principales de la aplicación. La definición de estos flujos críticos se realizará en colaboración con el equipo de **Data & Analytics**, con el objetivo de priorizar los caminos de mayor uso real y construir una batería de pruebas sólida y basada en datos.

---

## 6. Arquitectura del Proyecto

El proyecto utiliza **Cypress** con **Cucumber** (via [cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)) y sigue el patrón **Page Object Model**, garantizando mantenibilidad y legibilidad.

```
cypress/
├── features/       # Tests definidos en formato .feature (Gherkin)
├── fixtures/       # Sets de datos para los tests (.json, .csv, .xlsx, ...)
├── plugins/        # Configuración de plugins de Cypress
└── support/        # Actions, Page Objects y Step Definitions
```

### `features/`
Contiene los archivos `.feature` que Cypress ejecuta. Pueden organizarse en la raíz o en subcarpetas para mantener una estructura ordenada.

### `fixtures/`
Almacena los conjuntos de datos que se recuperan en los tests. Admite cualquier formato de archivo según las necesidades del proyecto (`.json`, `.csv`, `.xlsx`, etc.).

### `support/`
Contiene los actions, page objects y los step definitions asociados a los escenarios Cucumber.

---

## 7. Decisiones Técnicas

### Nomenclatura
Se adopta la convención **lowerCamelCase** para todo el proyecto.

### Idioma de las suites de pruebas
Las suites de pruebas se diseñan en **español**, dado que el objetivo principal es generar reportes legibles para el negocio o el cliente. Si el proyecto contempla una expansión internacional, se recomienda estudiar y acordar con el equipo la migración al inglés.

### Gestión del hCaptcha
Durante el proceso de login se detecta un **hCaptcha** habilitado. Se ha implementado una validación que verifica que el captcha se muestra correctamente cuando el sistema lo activa como mecanismo de bloqueo.

### Gestión del OTP
En entornos de prueba **no se recomienda** el uso de servicios reales de OTP. La solución óptima pasa por acordar con el equipo de desarrollo una de las siguientes estrategias:

| Opción | Descripción |
|---|---|
| **Mock en el backend** | Configurar el entorno de pruebas para que devuelva siempre un OTP fijo |
| **Interceptar la API** | Usar `cy.intercept` para mockear la respuesta de validación del OTP |
| **API interna** | Configurar un endpoint de pruebas que devuelva el OTP bajo demanda |
| **Twilio** | Llamar a la API de Twilio para extraer el OTP del SMS recibido *(requiere configuración adicional y conlleva costes)* |

---

## 8. Instalación

**Prerrequisito:** tener [Node.js](https://nodejs.org/) instalado.

```sh
npm install
```

---

## 9. Ejecución

Cypress permite lanzar los tests desde su interfaz visual o directamente desde consola.

### 9.1 Desde interfaz

```sh
npx cypress open
```

La interfaz cargará y mostrará todas las features definidas en el proyecto. Para ejecutar una, basta con seleccionarla.

### 9.2 Desde consola

Para ejecutar todos los tests:

```sh
npx cypress run
```

#### Filtrado por tags

Es posible parametrizar la ejecución especificando tags a nivel de test o de feature:

```sh
npx cypress run -e TAGS=@SmokeTest
```

Ejemplos de combinaciones:

```js
// Un único tag
tags = {"@SmokeTest"}

// OR — escenarios con @SmokeTest O @RegressionTest
tags = {"@SmokeTest, @RegressionTest"}

// AND — escenarios con @SmokeTest Y @RegressionTest
tags = {"@SmokeTest", "@RegressionTest"}

// Excluir un tag
tags = {"~@SmokeTest"}

// Incluir @RegressionTest, excluir @SmokeTest
tags = {"@RegressionTest, ~@SmokeTest"}

// Incluir @suiteDePruebas, excluir @SmokeTest y @RegressionTest
tags = {"@suiteDePruebas", "~@SmokeTest", "~@RegressionTest"}
```

### 9.3 Por entorno

Por defecto, Cypress carga la configuración del fichero `cypress.config.js`. Es posible crear un fichero de configuración por entorno, con su propia `baseUrl`, usuarios y configuraciones específicas.

Para indicar el fichero de configuración a usar:

```sh
# Interfaz
npx cypress open --config-file FICHERO_CONFIG.js

# Consola
npx cypress run --config-file FICHERO_CONFIG.js
```