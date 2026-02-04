const contenidosUnidad = {
	actividadesAnalisis: {
		id: "actividadesAnalisis",
		titulo: "3.2.1 Actividades para el análisis de requerimientos y diseño de la arquitectura del software",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.2.1 Actividades para el análisis de requerimientos y diseño de la arquitectura del software</div>
<div class="cardDesign clw border1Inf">

    <!-- SECCIÓN 1: Análisis de Requerimientos -->
    <div class="shadow2 border1 clgreyl1" style="margin-bottom: 30px;">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Análisis de requerimientos</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Se enfoca en identificar, entender y documentar lo que el cliente o usuario necesita del software; es decir, describe lo que el sistema debe hacer, así como las restricciones en su operación.
            </p>
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                <b>Actividades principales para el análisis de requerimientos:</b>
            </p>
        </div>
    </div>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">a. Recolección de requerimientos</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Consiste en levantar requerimientos con el cliente, puede ser a través de entrevistas, cuestionarios e inclusive por observación directa o bien revisando el o los sistemas anteriores, así como la documentación existente.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">b. Clasificación de requerimientos</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Los requerimientos se clasifican en:
            </p>
            <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2">
                <li><b>Funcionales:</b> enunciados que detallan lo que debe y no debe hacer el sistema, por ejemplo, permitir al usuario dar de alta a un cliente, no permitir facturar si el cliente tiene adeudos vencidos)</li>
                <li><b>No funcionales:</b> responden a cómo debe comportarse el sistema (rendimiento, seguridad, usabilidad, etc.)</li>
            </ul>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">c. Modelado de requerimientos</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Construcción de diagramas que permitan la visualización lógica del funcionamiento del sistema, se puede representar a través de:
            </p>
            <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2">
                <li>Diagramas de casos de uso</li>
                <li>Diagramas de actividad</li>
                <li>Diagramas de flujo de datos (DFD)</li>
                <li>Historias de usuario (en metodologías ágiles)</li>
            </ul>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">d. Validación y verificación</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Revisar los requerimientos con el cliente para corroborar que estén completos y claros; es decir, que no haya ambigüedades.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">e. Documentación</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Elaborar un documento con las especificaciones de requerimientos de software. Dicho documento será la base para el diseño y desarrollo.
            </p>
        </div>
    </div><br>

    <!-- SECCIÓN 2: Diseño de la estructura del software -->
    <div class="shadow2 border1 clgreyl1" style="margin-bottom: 30px; margin-top: 30px;">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Diseño de la estructura del software (arquitectura)</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                La arquitectura (organización de componentes) se diseña con base en los requerimientos.
            </p>
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                <b>Actividades principales para diseñar la estructura del software:</b>
            </p>
        </div>
    </div>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">a. Selección del estilo arquitectónico</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Se debe elegir el tipo de arquitectura que mejor se adapte al sistema, por ejemplo, arquitectura en capas, cliente-servidor, microservicios, modelo-vista-controlador (MVC), arquitectura orientada a eventos, entre otros.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">b. División del sistema en módulos</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2">
                <li>Identificar los componentes principales y sus funciones</li>
                <li>Definir claramente qué hará cada parte del sistema</li>
            </ul>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">c. Diseño de interfaces</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Especificar cómo se comunicarán los módulos entre sí (APIs, protocolos, servicios web, etc.)
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">d. Modelado arquitectónico</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Consiste en representar en forma gráfica la estructura a través de:
            </p>
            <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2">
                <li>Diagrama de componentes</li>
                <li>Diagrama de clases (UML)</li>
                <li>Diagrama de despliegue</li>
                <li>Diagrama de paquetes</li>
            </ul>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">e. Selección de tecnologías</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Seleccionar lenguajes de programación, frameworks, bases de datos, servicios en la nube y otras tecnologías, de acuerdo con la complejidad del proyecto.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">f. Documentación arquitectónica</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Documentar el diseño del software, incluyendo las decisiones arquitectónicas, modelos, tecnologías y justificaciones técnicas.
            </p>
        </div>
    </div><br>

    <!-- SECCIÓN 3: Actividades para la programación -->
    <div class="shadow2 border1 clgreyl1" style="margin-bottom: 30px; margin-top: 30px;">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">3.2.2 Actividades para la programación (implementación)</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                La programación también conocida como implementación consiste en convertir el diseño en código fuente ejecutable, desarrollando los componentes definidos en la arquitectura del software.
            </p>
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                <b>Actividades principales para la programación:</b>
            </p>
        </div>
    </div>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">a. Preparación del entorno de desarrollo</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Consiste en instalar y configurar el entorno de desarrollo integrado, compiladores, bibliotecas y dependencias.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">b. Codificación de los módulos del sistema</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Programar el código fuente y organizarlo en módulos, clases o funciones de acuerdo con la arquitectura e implementar algoritmos, estructura de datos y la lógica del negocio.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">c. Aplicación de estándares de codificación</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Uso de guías de estilo y convenciones de lenguaje.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">d. Documentación del código</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Es necesario realizar una documentación técnica con comentarios precisos y claros en el código.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">e. Pruebas unitarias y debugging</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Realizar pruebas para corroborar que los módulos funcionan de manera correcta y en su caso depurar y corregir los errores detectados.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">f. Control de versiones y colaboración</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Las funciones principales del control de versiones son: registrar cada cambio, recuperar versiones anteriores, permite trabajar en paralelo e integrar nuevas funcionalidades sin afectar la versión estable.
            </p>
        </div>
    </div><br>

</div>
</div>`,
	},
	actividadesProgramacion: {
		id: "actividadesProgramacion",
		titulo: "3.2.2 Actividades para la programación",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.2.2 Actividades para la programación (implementación)</div>
<div class="cardDesign clw border1Inf">
    <p class="clbktx textoDinamicoIdentificador textoReadingH2">
        La programación también conocida como implementación consiste en convertir el diseño en código fuente ejecutable, desarrollando los componentes definidos en la arquitectura del software.
    </p>
</div>
</div>`,
	},
	actividadesPruebas: {
		id: "actividadesPruebas",
		titulo: "3.2.3 Actividades para la implementación y pruebas",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.2.3 Actividades para la implementación y pruebas</div>
<div class="cardDesign clw border1Inf">
    <p class="clbktx textoDinamicoIdentificador textoReadingH2">
        Una vez que el programa se ha implementado se deben realizar las pruebas correspondientes.
    </p>
    
    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Pruebas</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Las pruebas se realizan para verificar y validar que un programa funcione correctamente, así como para detectar defectos o errores antes de usarlo.
            </p>
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                <b>Actividades principales para la realización de pruebas:</b>
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">a. Planificación de pruebas</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Crear un plan de pruebas en el que se defina qué se va a probar, cómo y con cuáles herramientas.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">b. Diseño de casos de prueba</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Crear casos de pruebas manuales y automatizadas, especificando entradas, acciones y resultados esperados.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">c. Pruebas de desarrollo</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Se realizan con el propósito de comprobar la funcionalidad, descubrir defectos; es decir, descubrir bugs en el software (Sommerville, 2011) y se realizan en tres niveles de granulación:
            </p>
            <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2">
                <li><b>Pruebas de unidad,</b> se ponen a prueba unidades de programa o clases de objetos individuales.</li>
                <li><b>Pruebas del componente,</b> los componentes se crean cuando se integran muchas unidades individuales; en este sentido, las pruebas se enfocan en probar interfaces del componente.</li>
                <li><b>Pruebas del sistema,</b> estas pruebas se centran en probar las interacciones de los componentes. Algunos o todos los componentes se integran en el sistema y éste se prueba como un todo.</li>
            </ul>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">d. Pruebas de rendimiento</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Se realizan para garantizar que el sistema procese su carga pretendida, implica hacer pruebas aumentando la carga, hasta que el rendimiento del sistema se vuelva inaceptable.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">e. Pruebas de usuario</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Se realizan por parte del usuario o cliente con la finalidad de que éste valide que el sistema está funcionando adecuadamente.
            </p>
        </div>
    </div><br>

    <div class="shadow2 border1 clgreyl1">
        <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">f. Registro y gestión de errores</div>
        <div class="cardDesign clgreyl1 border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Documentar los bugs (errores encontrados) y dar seguimiento hasta resolverlos.
            </p>
        </div>
    </div><br>
</div>`,
	},
	actividadesDespliegue: {
		id: "actividadesDespliegue",
		titulo: "3.2.4 Actividades para el despliegue y mantenimiento",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.2.4 Actividades para el despliegue y mantenimiento</div>
<div class="cardDesign clw border1Inf">
    <p class=" clbktx textoDinamicoIdentificador textoReadingH2">
        Consiste en poner en funcionamiento la aplicación o sistema de software en un entorno real.<br><br>
        Actividades principales para el despliegue:<br><br>
        <div class="shadow2 border1 clgreyl1 simpleCardText">
                        <ol class="browser-default clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn" type="a">
                            <li>
                               Preparación del entorno de producción <br>
Configurar del hardware y software (servidores, redes, bases de datos, etc).

                            </li>
                            <li>
                                Migración de datos <br>
Transferir datos del sistema antiguo al nuevo, verificando la integridad y compatibilidad de los datos que se migraron.

                            </li>
                            <li>
                               Capacitación de usuarios <br>
Preparar a los usuarios para operar el software, proporcionarles manual de usuario y documentación técnica.

                            </li>
                            <li>
          Gestión del cambio y soporte inicial <br>
Acompañamiento, soporte, asistencia para resolver problemas iniciales en el uso del software y de ser necesario realizar pequeños ajustes.

                            </li>

                            <li>
                            Mantenimiento inicial <br>
Corregir errores no detectados en la etapa de pruebas, pero que se están presentando durante la ejecución del software; quizá mejorar el rendimiento y otras mejoras menores.

                            </li>
                        </ol>
                    </div>
    </p>
    <p class=" clbktx textoDinamicoIdentificador textoReadingH2">Posterior al despliegue del software se realizan un monitoreo y mantenimiento continuo. 
Los diferentes tipos de mantenimiento son:</p>

 <div class="shadow2 border1 clgreyl1 simpleCardText">
                        <ol class="browser-default clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn" type="I">
                            <li>
                               Mantenimiento correctivo <br>
Se registran y se corrigen los fallos que vayan surgiendo


                            </li>
                            <li>
                          Mantenimiento adaptativo <br>
Se realizan ajustes derivados del entorno operativo (navegadores, nuevas versiones del sistema operativo, etc.)


                            </li>
                            <li>
                             Mantenimiento perfectivo <br>
Todo es susceptible de mejorarse, todo es perfectible.


                            </li>
                            <li>
      Mantenimiento preventivo <br>
Refactorización del código para prevenir futuros problemas


                            </li>

                            <li>
                            Mantenimiento inicial <br>
Corregir errores no detectados en la etapa de pruebas, pero que se están presentando durante la ejecución del software; quizá mejorar el rendimiento y otras mejoras menores.

                            </li>
                        </ol>
                    </div>

</div>
</div>`,
	},
	documentacion: {
		id: "documentacion",
		titulo: "3.2.5 Documentación",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.2.5 Documentación</div>
<div class="cardDesign clw border1Inf">
    <p class=" clbktx textoDinamicoIdentificador textoReadingH2">
        La documentación de software juega un papel imprescindible en el ciclo de vida del desarrollo de un programa. Te ayudará a entender 
        de manera sencilla los programas y procesos, y con esto podrás evitar que el conocimiento se pierda. Visualicemos algunos 
        aspectos clave:<br><br>

        Te has preguntado ¿Qué es la documentación de software? Pues te vamos a decir que cuando hablamos de la documentación de software 
        nos vamos a referir a la información orientada a la descripción del sistema o producto para quienes se encargan de desarrollarlo, 
        implementarlo y utilizarlo. Incluye manuales, funciones de ayuda, versiones en línea y más. Además, te permitirá comprender el 
        producto, su interfaz, capacidades y propiedades.<br><br>

        A continuación te mencionaremos algunas de las características que debe tener la documentación de software:<br><br>
        
    </p>
    <div class="shadow2 border1 clgreyl1 simpleCardText">
        <ul class="browser-default clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
            <li>Describe el producto tecnológico y los procesos de creación.</li>
            <li>Registra el proceso de desarrollo del sistema.</li>
            <li>Ayuda en la solución de problemas.</li>
            <li>Debe ser lo suficientemente detallada para facilitar su uso por parte de los usuarios finales y el equipo de desarrollo y soporte.</li>
        </ul>
    </div><br>
    <p class=" clbktx textoDinamicoIdentificador textoReadingH2">
        Tipos de documentación de software:
    </p>
    <div class="cardDesign clw border1Inf">
        <section class="cardDesign_container">
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Requisitos</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Identifica atributos, capacidades y características del sistema. Describe las necesidades del cliente y las funcionalidades 
                        requeridas por el software. Esto incluye documentos como el Documento de Requisitos del Usuario (URD), el Documento de 
                        Requisitos Funcionales (FRD) y el Documento de Requisitos Técnicos (TRD). 
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Arquitectura/Diseño</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Ofrece una visión general del software. Describe la arquitectura y el diseño del software. Puede incluir diagramas de 
                        arquitectura, diagramas de flujo, diagramas de clases, diagramas de secuencia, entre otros. También puede incluir una 
                        descripción detallada de los componentes del sistema y sus interacciones.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación de código</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Comentarios dentro del código fuente que explican la lógica detrás de cada función, clase o sección importante. También 
                        puede incluir guías de estilo de codificación para mantener la consistencia en el código.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación técnica</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Describe aspectos técnicos del software, como la instalación, configuración, integración con otros sistemas, APIs, etc. 
                        Esta documentación es útil para los desarrolladores que necesitan entender cómo utilizar o extender el software.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación de pruebas</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Describe los casos de prueba y los resultados de las pruebas realizadas durante el desarrollo del software. Esto puede 
                        incluir documentos como el plan de pruebas, Informes de pruebas y matrices de rastreo de requisitos a pruebas.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación de despliegue y operaciones</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Describe los procedimientos para implementar, mantener y operar el software en un entorno de producción. Puede incluir 
                        guías de instalación, configuración, monitoreo y resolución de problemas.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación del usuario</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Describe cómo utilizar el software desde la perspectiva del usuario final. Puede incluir manuales de usuario, tutoriales, 
                        guías de inicio rápido, preguntas frecuentes, entre otros.
                    </p>
                </div>
            </div>
            <div class="shadow2 border1 clgreyl1">
                <div class="textoTitulo titleContainer clbktx clgreyl2 border1Sup">Documentación de mantenimiento</div>
                <div class="cardDesign clgreyl1 border1Inf">
                    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
                        Describe cómo mantener y actualizar el software a lo largo del tiempo. Puede incluir registros de cambios, hojas 
                        de ruta de desarrollo, políticas de versión y parches, entre otros.
                    </p>
                </div>
            </div>
        </section>
    </div><br>

    <p class="clbktx textoDinamicoIdentificador textoReadingH2 textBoldOwn">
        Es importante mantener esta documentación actualizada a lo largo del ciclo de vida del software, ya que ayuda a facilitar la colaboración 
        entre los miembros del equipo, garantiza la transferencia de conocimiento y facilita la resolución de problemas y la mejora continua 
        del producto.<br><br>

        La documentación de software es fundamental ya que te permitirá mantener la claridad y el conocimiento en el desarrollo y uso de programas. 
    </p>

</div>
</div>`,
	},
	gestionSostenibilidad: {
		id: "gestionSostenibilidad",
		titulo: "3.3 Gestión de sostenibilidad",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">3.3 Gestión de sostenibilidad</div>
<div class="cardDesign clw border1Inf">
    <p class=" clbktx textoDinamicoIdentificador textoReadingH2">
        La gestión de sostenibilidad en el desarrollo del software puede ser entendida como el proceso de diseñar, construir y ejecutar 
        aplicaciones de software que minimicen el impacto ambiental, social y económico de la tecnología. El software sostenible busca 
        reducir el consumo de energía, las emisiones de gases de efecto invernadero, los residuos electrónicos y otros factores que afectan 
        negativamente al planeta y a las personas. <br><br>
        
        Para que logres este objetivo, puedes aplicar diferentes principios y buenas prácticas de la ingeniería de software sostenible, 
        tales como:<br><br>

        Considerar la sostenibilidad desde el inicio del ciclo de vida del software, incluyendo los requisitos, el diseño, la implementación, 
        las pruebas y el mantenimiento.<br><br>
        
        Utilizar herramientas y metodologías que faciliten la medición, el análisis y la optimización del desempeño ambiental, social y 
        económico del software. <br><br>

        Adoptar estándares y normativas internacionales que promuevan la transparencia y la responsabilidad social en 
        el desarrollo del software. <br><br>

        Incorporar la participación y el feedback de los usuarios y los grupos de interés en el proceso de desarrollo, para asegurar que 
        el software satisfaga sus necesidades y expectativas. 

    </p>
</div>
</div>`,
	},
	materialApoyo: {
		id: "materialApoyo",
		titulo: "Material de apoyo",
		icono: "auto_stories",
		contenido: `
        <section class="containerActividadAprendizajeFather">
    <div class="textoTitulo clbktx">Material de apoyo</div>
    <div class="shadow4 border1 clw">
        <div class="cardDesign clw border1Inf">
            <p class="clbktx textoDinamicoIdentificador textoReadingH2">
                Por el momento no hay material de apoyo disponible para esta unidad.
            </p>
            <div class="defaultImage">
                <div class="defaultImageContent" id="notFound"></div>
            </div>
            <span class="referenciaIcono clgreyl1 border1 clbktx">Retomado de Pixeltrue proveniente de &nbsp; 
                <a href="https://icons8.com/illustrations/illustration/pixeltrue-searching" target="_blank">Ouch!</a>
            </span>
        </div>
    </div>
</section>
        `,
	},
	actividades: {
		id: "actividades",
		titulo: "Actividades de aprendizaje",
		icono: "fitness_center",
		contenido: `<!--Tarjeta con las actividades-->
<section class="containerActividadAprendizajeFather">
<div class="textoTitulo clbktx">Actividades de aprendizaje</div>
<section class="gridActividadesAprendizaje">
    <!--Tarjeta 4-->
    <div class="actividadesAprendizaje border1 clgreyl2 shadow2 tarjetaActividades">
        <p class="cardTitleActividad tituloActividadAprendizaje clgreyl1 clbktx">Actividad 3</p>
        <p class="truncate descActividadAprendizaje clgreyl1 clbktx">Plan de gestión para la dirección del proyecto</p>
        <a href="./pdf/actividades/ACTIVIDAD_3 Plan de gestion para la dir del proyecto.pdf" target="_blank">
            <div class="buttonDownloadActividadAprendizaje clw border1 shadow2 waves-effect">
                <i class="material-icons clbktx">download</i>
                <span class="clbktx">Descargar</span>
            </div>
        </a>
    </div>

    <div class="actividadesAprendizaje border1 clgreyl2 shadow2 tarjetaActividades">
        <p class="cardTitleActividad tituloActividadAprendizaje clgreyl1 clbktx">Actividad 4</p>
        <p class="truncate descActividadAprendizaje clgreyl1 clbktx">Plan de desarrollo del software</p>
        <a href="./pdf/actividades/ACTIVIDAD_4 Plan de desarrollo del software.pdf" target="_blank">
            <div class="buttonDownloadActividadAprendizaje clw border1 shadow2 waves-effect">
                <i class="material-icons clbktx">download</i>
                <span class="clbktx">Descargar</span>
            </div>
        </a>
    </div>

</section>
</section>`,
	},
	cierre: {
		id: "cierre",
		titulo: "Cierre de la unidad temática",
		icono: "local_library",
		contenido: `<div class="shadow4 border1 clw">
<div class="textoTitulo titleContainer white-text colorCardTitleContent border1Sup">Cierre de la unidad temática
</div>
<div class="cardDesign clw border1Inf">
    <p class="clbktx textoDinamicoIdentificador textoReadingH2">
        Has concluido esta unidad temática, por lo que cuentas con los conocimientos básicos acerca de los aspectos técnicos y ambientales del proyecto, 
        mismos que deberán ser incorporados en tu proyecto.
    </p>
    <p class="clbktx textoDinamicoIdentificador textoReadingH2">
        Con todo lo que has trabajado, ya tienes información suficiente e incluso ya la estás documentando en tu proyecto. 
        Ha llegado el momento de que dicha información se represente en términos de dinero; es decir, ya estás preparado(a) para construir los presupuestos asociados a tu proyecto, 
        tema que abordarás en la siguiente unidad temática.
    </p>
    
    <div class="defaultImage">
        <div class="defaultImageContent" id="cierre"></div>
    </div>
    <span class="referenciaIcono clgreyl1 border1 clbktx">Retomado de Pixeltrue proveniente de &nbsp;
        <a href="https://icons8.com/illustrations/illustration/pixeltrue-success" target="_blank">Ouch!</a>
    </span>
</div>
</div>`,
	},
	referencias: {
		id: "referencias",
		titulo: "Referencias",
		icono: "local_library",
		contenido: `11 (referencias)`,
	},
	referencia12: {
		id: "referencia12",
		titulo: "Referencia 12",
		icono: "local_library",
		contenido: `12`,
	},
	referencia13: {
		id: "referencia13",
		titulo: "Referencia 13",
		icono: "local_library",
		contenido: `13`,
	},
	referencia14: {
		id: "referencia14",
		titulo: "Referencia 14",
		icono: "local_library",
		contenido: `14`,
	},
	referencia15: {
		id: "referencia15",
		titulo: "Referencia 15",
		icono: "local_library",
		contenido: `15`,
	},
	referencia16: {
		id: "referencia16",
		titulo: "Referencia 16",
		icono: "local_library",
		contenido: `16`,
	},
};

// Exportar el objeto de contenidos para que pueda ser importado por unidad3.js
export { contenidosUnidad };
