# FinanzaFlow — Control de Finanzas Personales para Universitarios

## 1. Nombre del proyecto

FinanzaFlow es un proyecto académico del Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI), Universidad de Guadalajara.

| Dato | Información |
| --- | --- |
| Materia | Desarrollo de Aplicaciones Web en la Nube y Móviles |
| Profesor | ZEUS EMANUEL GUTIERREZ COBIAN |
| Calendario escolar | 2026-B |
| Repositorio | [FinanzaFlow en GitHub](https://github.com/dantemtzz222/finanzaflow-proyecto-final) |
| Aplicación publicada | [FinanzaFlow en Vercel](https://finanzaflow-proyecto-final.vercel.app/) |

## 2. Descripción general de la aplicación

FinanzaFlow es una aplicación web dirigida principalmente a estudiantes universitarios. Permite registrar ingresos y gastos, consultar movimientos y dar seguimiento a metas de ahorro desde una interfaz que se adapta a computadora y celular.

## 3. Problema o necesidad que resuelve

Los gastos de transporte, alimentación y materiales escolares suelen hacerse en distintos momentos del día. Cuando quedan dispersos o se olvidan, es difícil saber cuánto se ha gastado y cuánto dinero queda disponible. FinanzaFlow reúne esos registros para facilitar la organización financiera y ayudar a dar seguimiento a los objetivos de ahorro.

## 4. Integrantes del equipo y rol de cada uno

| Integrante | Responsabilidad |
| --- | --- |
| **Dante Martínez Ruíz** | Arquitectura inicial, navegación, contexto financiero, almacenamiento local, pie de página institucional y configuración inicial del despliegue. |
| **Laura Mariana Macías García** | Formulario de movimientos, validaciones, historial, búsqueda, filtros, eliminación con confirmación y evidencias de sus módulos. |
| **Viviana Jacqueline Galaviz Cortés** | Dashboard, gráficas, comparativa mensual, metas de ahorro, abonos, pruebas de integración y documentación técnica final. |

### Commits del equipo

| Integrante | Commit | Aportación |
| --- | --- | --- |
| Dante Martínez Ruíz | [`c5f6696`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/c5f6696c349bc17b0ea9f22fec59436947e3a91b) | Inicio del proyecto con Create Next App. |
| Dante Martínez Ruíz | [`19305a3`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/19305a3f9e832ca7af4dd5f570e1bdc628ea2187) | Estructura modular, navegación y contexto financiero. |
| Dante Martínez Ruíz | [`10ac856`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/10ac856706bf90e6b199a615177062f7ee0f1365) | Pie de página institucional y logo de CUCEI. |
| Laura Mariana Macías García | [`e9e4c87`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/e9e4c87d53e719e2dfd151f6503bd7981a6a5d09) | Formulario de ingresos y gastos. |
| Laura Mariana Macías García | [`d1193a6`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/d1193a64817999295801e895a9090740eed9ea2b) | Historial de movimientos y filtros. |
| Viviana Jacqueline Galaviz Cortés | [`f0730a54`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/f0730a5467e4f25ead2612d470df2a62d5ebebb5) | Resumen financiero y gráfica de gastos. |
| Viviana Jacqueline Galaviz Cortés | [`7ca9a07`](https://github.com/dantemtzz222/finanzaflow-proyecto-final/commit/7ca9a079d285669ec524f954720495ead769f6f7) | Metas de ahorro y abonos. |

GitHub vincula los commits de Laura a [`@lau-maciass`](https://github.com/lau-maciass) y los de Viviana a [`@vivianagalaviz`](https://github.com/vivianagalaviz). Los commits de Dante figuran con el nombre de Git «Dante Martinez», sin un perfil vinculado en el historial público.

## 5. Tecnologías utilizadas

Las versiones de las dependencias se consultaron en [`package.json`](package.json) y [`package-lock.json`](package-lock.json).

| Tecnología | Uso |
| --- | --- |
| Next.js 16.5.0 | Estructura de la aplicación con App Router y compilación con Turbopack. |
| React y React DOM 19.3.1 | Interfaz con componentes escritos en JavaScript y JSX. |
| Tailwind CSS 4.3.3 | Estilos y diseño responsivo, con `@tailwindcss/turbopack` 4.3.3. |
| Lucide React 1.87.0 | Iconos de navegación, acciones y estados. |
| React Context y `localStorage` | Datos financieros compartidos entre pantallas y almacenamiento en el navegador. |
| Node.js y npm | Instalación, ejecución y compilación. El entorno de prueba usó Node.js 24.20.0 y npm 11.19.0. |
| ESLint 10.16.0 | Revisión del código con `eslint-config-next` 16.5.0. |
| Git y GitHub | Historial de cambios y colaboración del equipo. |
| Vercel | Alojamiento de la aplicación pública. |

## 6. Herramientas de inteligencia artificial utilizadas

| Herramienta | Uso durante el desarrollo |
| --- | --- |
| ChatGPT | Organización del trabajo, planificación, preparación de prompts y revisión de actividades. |
| Codex | Diagnóstico, implementación y pruebas del Dashboard y las metas de ahorro de Viviana. |
| Claude Code | Diagnóstico, implementación y pruebas del formulario y el historial de Laura. |

Estas herramientas se usaron como apoyo durante el desarrollo. Las funciones de FinanzaFlow se ejecutan con la lógica del proyecto, sin un módulo de IA integrado.

## 7. Prompts principales utilizados

| Etapa | Resumen del prompt | Resultado |
| --- | --- | --- |
| Diagnóstico inicial | Revisar Git, las dependencias y el contexto financiero antes de hacer cambios. | Se identificaron los archivos asignados, las funciones disponibles y los módulos que faltaba completar. |
| Formulario de ingresos y gastos | Crear el registro con categorías según el tipo, validaciones, confirmación y control de envíos repetidos. | Se completó el formulario y se probó el alta de movimientos. |
| Historial y filtros | Mostrar los movimientos por fecha, combinar búsqueda y filtros y pedir confirmación antes de eliminar. | Se completó el historial, incluidos sus estados vacíos. |
| Dashboard y gráficas | Mostrar las cifras acumuladas, agrupar los gastos y comparar ingresos y gastos del mes local. | Se añadieron las gráficas, los movimientos recientes ordenados y el resumen de metas activas. |
| Metas de ahorro y abonos | Crear metas, validar montos y fechas, registrar abonos y mostrar el progreso al centavo. | Se completaron los formularios, el resumen de ahorro y los estados de meta activa y completada. |
| Integración y pruebas | Recorrer los cuatro módulos con datos ficticios y comprobar la persistencia, la consola y la vista móvil. | Se validó el flujo local y se comprobó la versión pública en Vercel. |
| Documentación final | Reunir las aportaciones, organizar nueve capturas y comprobar el pie de página con los nombres confirmados. | Se preparó el README y se actualizaron las capturas que mostraban los nombres anteriores. |

Durante las pruebas se aclaró el mensaje para montos como `1e3`, se bloqueó el doble envío del formulario y se ajustó el encabezado del historial para pantallas móviles. En metas se corrigió el cálculo del último abono para cerrar con precisión de centavos. En la prueba, **$0.05 + $0.16** se guardó como **$0.21** y la meta llegó al 100 %.

## 8. Funcionalidades principales

- **Dashboard.** Muestra el balance acumulado, los ingresos y los gastos. Incluye una gráfica de gastos por categoría, una comparativa de ingresos y gastos del mes local, los tres movimientos más recientes y el avance de las metas activas.
- **Registrar movimiento.** Permite elegir ingreso o gasto y capturar concepto, monto en MXN, categoría, fecha y una nota opcional. Valida los datos y muestra una confirmación al registrar el movimiento.
- **Historial.** Ordena los movimientos por fecha, del más reciente al más antiguo. Combina el buscador por concepto, nota o categoría con filtros por tipo y categoría. Pide confirmación antes de eliminar y muestra mensajes cuando no hay movimientos o coincidencias.
- **Metas de ahorro.** Permite crear metas con fecha límite y ahorro inicial opcional. Muestra el objetivo, lo ahorrado, el monto pendiente y una barra de progreso. Valida que cada abono sea positivo, que tenga hasta dos decimales y que no supere el faltante. Las metas completadas permanecen visibles en esta pantalla y dejan de admitir abonos.

La navegación usa una barra de opciones en escritorio y un menú desplegable en celular. El contexto financiero comparte los datos entre las cuatro pantallas.

Los movimientos y las metas se guardan en `localStorage` de cada navegador. Se conservan al recargar y cada navegador y dispositivo mantiene sus propios datos, sin base de datos central ni sincronización entre dispositivos. Los abonos aumentan únicamente el ahorro de la meta. El balance se calcula con los ingresos y gastos registrados, por lo que no descuenta automáticamente los abonos.

**Restaurar ejemplo** reemplaza los movimientos y las metas guardados en ese navegador por los datos iniciales de demostración.

## 9. Estructura del proyecto

```text
finanzaflow-proyecto-final/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── Dashboard.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── SavingsGoals.jsx
│   ├── TransactionForm.jsx
│   └── TransactionHistory.jsx
├── context/
│   └── FinanceContext.jsx
├── docs/
│   └── capturas/
├── public/
│   └── logo-cucei.png
├── package.json
├── package-lock.json
└── README.md
```

- `app/` contiene la página principal, el diseño general y los estilos globales.
- `components/` reúne `Dashboard.jsx`, `TransactionForm.jsx`, `TransactionHistory.jsx` y `SavingsGoals.jsx`. También contiene la navegación y el pie de página.
- `context/FinanceContext.jsx` administra los movimientos, las metas, los totales y la persistencia local.
- `public/` contiene los recursos estáticos, incluido el logo de CUCEI.
- `docs/capturas/` guarda las evidencias visuales y `README.md` describe el proyecto y las pruebas.

## 10. Instrucciones para instalar y ejecutar

Instala Git y Node.js con npm. Para reproducir el entorno de prueba, usa Node.js 24 y ejecuta los siguientes comandos.

```bash
git clone https://github.com/dantemtzz222/finanzaflow-proyecto-final.git
cd finanzaflow-proyecto-final
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La aplicación funciona con el almacenamiento del navegador, sin configurar una base de datos externa ni claves de API.

Puedes revisar y compilar el proyecto con los siguientes comandos.

```bash
npm run lint
npm run build
```

Para iniciar la versión compilada, ejecuta `npm run start` después de que termine `npm run build`.

## 11. Capturas de pantalla y evidencias

Las capturas de la aplicación usan datos ficticios. Puedes explorar las cuatro pantallas en la [aplicación publicada en Vercel](https://finanzaflow-proyecto-final.vercel.app/).

### Dashboard y gráficas

Vista general con las tarjetas financieras, los últimos movimientos y las metas activas.

![Dashboard con balance, ingresos, gastos, gráficas y metas activas](docs/capturas/dashboard.png)

Detalle de la distribución de gastos por categoría y la comparativa mensual.

![Gráficas de gastos por categoría y comparativa mensual](docs/capturas/graficas.png)

### Registro e historial

Formulario con un gasto ficticio de **$85.50** en la categoría Educación.

![Formulario de registro con un gasto ficticio de copias para laboratorio](docs/capturas/registro.png)

Historial con seis movimientos ordenados por fecha.

![Historial de seis movimientos con sus fechas, categorías e importes](docs/capturas/historial.png)

La búsqueda «CAFE» y los filtros Gastos y Antojos encontraron un resultado.

![Historial filtrado con un resultado para CAFE en la categoría Antojos](docs/capturas/filtros.png)

### Metas de ahorro y vista móvil

Confirmación de la creación de una meta ficticia de **$2,000.00**.

![Meta de material universitario creada al cero por ciento](docs/capturas/metas.png)

Abono de **$500.00** aplicado a la meta, con **25 %** de avance y **$1,500.00** pendientes.

![Confirmación de abono con la meta al veinticinco por ciento](docs/capturas/abonos.png)

Vista móvil de Metas con una meta completada y dos activas.

![Vista móvil del formulario y las tarjetas de metas de ahorro](docs/capturas/vista-movil.png)

### Colaboración en GitHub

Historial público de la rama `main` con los siete commits del equipo.

![Historial público de GitHub con los commits de Viviana, Laura y Dante](docs/capturas/commits-equipo.png)

### Pruebas finales

| Prueba | Resultado observado |
| --- | --- |
| Registro, gráficas e historial | Con un ingreso ficticio de $1,000.00 y un gasto de $150.00, el balance quedó en $3,830.00 y la gráfica se actualizó. La búsqueda y los filtros encontraron los movimientos. Al eliminar el gasto, el balance volvió a $3,980.00. |
| Creación y finalización de metas | Una meta de $2,000.00 avanzó al 25 % con $500.00. Se rechazó un abono superior al pendiente y se completó con los $1,500.00 restantes. El balance financiero siguió en $3,980.00. |
| Persistencia | Tras recargar se conservaron seis movimientos y tres metas, incluida la que se completó. El gasto eliminado siguió fuera del historial. |
| Escritorio y móvil | Las cuatro pantallas se comprobaron a 1440 px y 375 px sin desplazamiento horizontal. |
| Lint y compilación | `npm run lint` y `npm run build` terminaron correctamente. La compilación mostró la advertencia preexistente de Next.js sobre `forceWorkerThreads`. |
| Despliegue | En Vercel se comprobó el Dashboard, el registro, la búsqueda, los filtros y la eliminación, así como la creación de una meta y el registro de un abono. |

## 12. Conclusiones del equipo

El proyecto reúne cuatro módulos que comparten sus datos mediante un contexto común. Las pruebas verificaron que un cambio en los movimientos se reflejara en el Dashboard, que las metas llevaran su propio avance y que los registros permanecieran disponibles al recargar en el mismo navegador.

GitHub permitió seguir las aportaciones del equipo. El uso de IA durante el desarrollo ayudó a revisar validaciones de importes, prevenir duplicados y comprobar las pantallas. Los commits y las evidencias documentan el trabajo con componentes, persistencia local y pruebas de integración.
