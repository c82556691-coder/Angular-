# Mi Angular App

Este es un proyecto de Angular creado con la última versión de Angular. La aplicación está estructurada de la siguiente manera:

## Estructura del Proyecto

```
mi-angular-app
├── src
│   ├── app
│   │   ├── app-routing.module.ts      # Configuración de rutas de la aplicación
│   │   ├── app.component.html          # Plantilla HTML del componente principal
│   │   ├── app.component.scss          # Estilos SCSS del componente principal
│   │   ├── app.component.ts            # Lógica del componente principal
│   │   ├── app.module.ts               # Módulo raíz de la aplicación
│   │   ├── components                   # Carpeta para componentes
│   │   │   └── example
│   │   │       ├── example.component.html  # Plantilla HTML del componente Example
│   │   │       ├── example.component.scss  # Estilos SCSS del componente Example
│   │   │       └── example.component.ts    # Lógica del componente Example
│   │   ├── services                     # Carpeta para servicios
│   │   │   └── example.service.ts       # Servicio de ejemplo
│   │   └── models                       # Carpeta para modelos
│   │       └── index.ts                 # Modelos o interfaces utilizados
│   ├── assets
│   │   └── styles
│   │       └── _variables.scss          # Variables SCSS
│   ├── environments
│   │   ├── environment.ts               # Configuración del entorno de desarrollo
│   │   └── environment.prod.ts          # Configuración del entorno de producción
│   ├── index.html                       # Archivo HTML principal
│   ├── main.ts                          # Punto de entrada de la aplicación
│   ├── polyfills.ts                     # Polyfills para navegadores antiguos
│   ├── styles.scss                      # Estilos globales de la aplicación
│   └── test.ts                          # Configuración de pruebas unitarias
├── e2e
│   ├── src
│   │   └── app.e2e-spec.ts             # Especificaciones de pruebas end-to-end
│   └── protractor.conf.js               # Configuración para Protractor
├── angular.json                         # Configuración del proyecto Angular
├── package.json                         # Configuración para npm
├── tsconfig.json                        # Configuración para TypeScript
├── tslint.json                          # Configuración para TSLint
├── .gitignore                           # Archivos y carpetas ignorados por Git
└── README.md                            # Documentación del proyecto
```

## Instalación

Para instalar las dependencias del proyecto, ejecuta el siguiente comando:

```
npm install
```

## Ejecución

Para ejecutar la aplicación en modo de desarrollo, utiliza el siguiente comando:

```
ng serve
```

Luego, abre tu navegador y visita `http://localhost:4200`.

## Construcción

Para construir la aplicación para producción, utiliza el siguiente comando:

```
ng build --prod
```

Esto generará los archivos de la aplicación en la carpeta `dist/`.

## Pruebas

Para ejecutar las pruebas unitarias, utiliza el siguiente comando:

```
ng test
```

Para ejecutar las pruebas end-to-end, utiliza:

```
ng e2e
```

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.