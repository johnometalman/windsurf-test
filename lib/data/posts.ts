import { Post, PostPreview } from '@/types/blog';

export const posts: Post[] = [
  {
    id: 1,
    title: "Construyendo un Blog con Next.js y Markdown",
    slug: "construyendo-blog-nextjs-markdown",
    date: "26 de Diciembre, 2023",
    excerpt: "Aprende a crear un blog moderno y escalable utilizando Next.js, TypeScript y Markdown.",
    content: `
      <p>En este artículo, exploraremos cómo construir un blog moderno utilizando Next.js, TypeScript y Markdown. Esta combinación de tecnologías nos permite crear un sitio rápido, seguro y fácil de mantener.</p>
      
      <h2>¿Por qué Next.js para un blog?</h2>
      <p>Next.js ofrece renderizado del lado del servidor (SSR) y generación de sitios estáticos (SSG), lo que lo hace ideal para blogs. Además, su sistema de enrutamiento basado en archivos simplifica la creación de páginas dinámicas. La capacidad de generar páginas estáticas durante el tiempo de construcción mejora significativamente el rendimiento y la optimización SEO.</p>
      
      <h2>Ventajas de usar TypeScript</h2>
      <p>TypeScript agrega tipado estático a JavaScript, lo que significa que puedes detectar errores durante el desarrollo en lugar de en tiempo de ejecución. Esto es especialmente útil para proyectos grandes como un blog, donde la mantenibilidad y la escalabilidad son cruciales. TypeScript mejora la experiencia del desarrollador con autocompletado inteligente y documentación implícita en el código.</p>
      
      <h2>Markdown para contenido</h2>
      <p>Markdown es un lenguaje de marcado ligero que permite escribir contenido utilizando una sintaxis simple y fácil de leer. Para un blog, esto significa que puedes escribir artículos en archivos de texto plano que luego se convierten en HTML. Esto separa el contenido de la presentación y hace que sea fácil versionar, migrar y mantener el contenido del blog.</p>
      
      <h2>Estructura del proyecto recomendada</h2>
      <p>Una buena organización del proyecto es esencial para la mantenibilidad a largo plazo. Recomendamos una estructura que separe claramente las páginas, componentes, utilidades y contenido. Esto permite un desarrollo más eficiente y hace que sea más fácil para otros desarrolladores entender y contribuir al proyecto.</p>
      
      <h2>Optimizaciones de rendimiento</h2>
      <p>Next.js incluye optimizaciones automáticas como división de código, precarga de rutas y optimización de imágenes. Estas características aseguran que tu blog cargue rápidamente y ofrezca una excelente experiencia de usuario, lo que es fundamental para la retención de lectores y el posicionamiento en motores de búsqueda.</p>
      
      <h2>Despliegue y hosting</h2>
      <p>Una de las grandes ventajas de Next.js es su facilidad de despliegue. Puedes desplegar tu blog en plataformas como Vercel (creadores de Next.js), Netlify, o cualquier servicio de hosting que soporte Node.js. Muchas de estas plataformas ofrecen despliegue continuo, lo que significa que cada vez que actualices tu código, el sitio se actualizará automáticamente.</p>
    `,
    image: "/placeholder.svg",
    category: "Desarrollo Web"
  },
  {
    id: 2,
    title: "React Hooks Explicados",
    slug: "react-hooks-explicados",
    date: "20 de Diciembre, 2023",
    excerpt: "Aprende a usar los Hooks de React para manejar el estado y los efectos secundarios.",
    content: `
      <p>Los Hooks de React revolucionaron la forma en que escribimos componentes funcionales. Introducidos en React 16.8, permiten usar estado y otras características de React sin necesidad de escribir clases. Este cambio fundamental ha simplificado significativamente el desarrollo con React.</p>
      
      <h2>¿Qué son los Hooks?</h2>
      <p>Los Hooks son funciones especiales que te permiten "enganchar" características de React en componentes funcionales. Antes de los Hooks, solo los componentes de clase podían tener estado y usar características del ciclo de vida. Ahora, con los Hooks, los componentes funcionales pueden hacer todo lo que hacían los componentes de clase, pero de una manera más limpia y reutilizable.</p>
      
      <h2>Hooks principales y sus usos</h2>
      
      <h3>useState - Manejo de estado</h3>
      <p>El Hook useState es probablemente el más utilizado. Permite añadir estado local a componentes funcionales. Puedes declarar múltiples variables de estado en un solo componente, y React se encargará de preservar estos estados entre re-renderizados.</p>
      
      <h3>useEffect - Efectos secundarios</h3>
      <p>El Hook useEffect se utiliza para manejar efectos secundarios en componentes funcionales. Esto incluye operaciones como suscripciones a datos, manipulación manual del DOM, y peticiones a APIs. Puedes especificar dependencias para controlar cuándo se ejecuta el efecto.</p>
      
      <h3>useContext - Contexto de React</h3>
      <p>useContext simplifica el acceso al contexto de React, permitiendo compartir datos a través del árbol de componentes sin tener que pasar props manualmente en cada nivel. Esto es especialmente útil para temas, autenticación, o cualquier dato global que necesite ser accedido por muchos componentes.</p>
      
      <h3>Hooks adicionales importantes</h3>
      <p>Además de los Hooks básicos, React proporciona otros Hooks especializados como useReducer para manejar estados complejos, useCallback y useMemo para optimizaciones de rendimiento, y useRef para mantener referencias a elementos del DOM o valores mutables que no desencadenan re-renderizados.</p>
      
      <h2>Buenas prácticas con Hooks</h2>
      <p>Es importante seguir ciertas reglas al usar Hooks. Los Hooks solo deben ser llamados en el nivel superior de los componentes, no dentro de bucles, condiciones o funciones anidadas. También es una buena práctica extraer lógica compleja en Hooks personalizados, lo que promueve la reutilización y hace que los componentes sean más fáciles de entender y probar.</p>
      
      <h2>Hooks personalizados</h2>
      <p>Una de las características más poderosas de los Hooks es la capacidad de crear tus propios Hooks personalizados. Esto te permite extraer lógica de componentes y reutilizarla en diferentes partes de tu aplicación. Los Hooks personalizados siguen las mismas reglas que los Hooks incorporados y pueden usar otros Hooks dentro de ellos.</p>
      
      <h2>Conclusión</h2>
      <p>Los Hooks han transformado positivamente el ecosistema de React, haciendo que el código sea más limpio, más fácil de entender y más reutilizable. A medida que te familiarices con ellos, descubrirás que permiten patrones de diseño elegantes y eficientes que antes eran difíciles o imposibles de lograr con componentes de clase.</p>
    `,
    image: "/placeholder.svg",
    category: "React"
  },
  {
    id: 3,
    title: "CSS Moderno con Tailwind",
    slug: "css-moderno-con-tailwind",
    date: "15 de Diciembre, 2023",
    excerpt: "Descubre cómo crear diseños impresionantes con Tailwind CSS de manera eficiente.",
    content: `
      <p>Tailwind CSS es un framework de CSS de utilidad que ha ganado popularidad por su enfoque único en el desarrollo frontend. A diferencia de frameworks tradicionales que proporcionan componentes predefinidos, Tailwind ofrece clases de utilidad atómicas que puedes combinar para crear diseños completamente personalizados.</p>
      
      <h2>Filosofía de Tailwind CSS</h2>
      <p>Tailwind se basa en la premisa de que es más eficiente construir interfaces combinando clases de utilidad pequeñas y específicas que escribir CSS personalizado o depender de componentes predefinidos. Este enfoque permite un desarrollo más rápido y mantiene los estilos consistentes en toda la aplicación.</p>
      
      <h2>Ventajas principales</h2>
      
      <h3>Desarrollo más rápido</h3>
      <p>Con Tailwind, puedes prototipar y construir interfaces rápidamente sin cambiar constantemente entre archivos HTML y CSS. Las clases de utilidad son intuitivas y permiten aplicar estilos directamente en el marcado.</p>
      
      <h3>Diseño consistente</h3>
      <p>Tailwind fomenta el uso de un sistema de diseño consistente. Las escalas para espaciados, colores, tipografías y breakpoints están predefinidas en la configuración, lo que garantiza coherencia visual en toda la aplicación.</p>
      
      <h3>Sin CSS no utilizado</h3>
      <p>Tailwind utiliza PurgeCSS para eliminar todas las clases no utilizadas en producción, resultando en archivos CSS extremadamente pequeños y optimizados.</p>
      
      <h3>Responsive por diseño</h3>
      <p>El diseño responsive está integrado en Tailwind a través de prefijos de breakpoint. Puedes aplicar diferentes estilos para diferentes tamaños de pantalla usando la misma clase con un prefijo, lo que simplifica enormemente el desarrollo de interfaces responsive.</p>
      
      <h3>Altamente personalizable</h3>
      <p>Aunque Tailwind viene con valores por defecto sensibles, puedes personalizar prácticamente todo a través del archivo de configuración. Esto incluye colores, fuentes, espaciados, breakpoints y más, permitiéndote adaptar Tailwind completamente a las necesidades de tu proyecto.</p>
      
      <h2>Flujo de trabajo típico</h2>
      <p>El flujo de trabajo con Tailwind generalmente implica instalar el framework, configurarlo según las necesidades del proyecto, y luego construir interfaces combinando clases de utilidad. Para proyectos más grandes, es común extraer combinaciones frecuentes de clases en componentes reutilizables.</p>
      
      <h2>Integración con frameworks JavaScript</h2>
      <p>Tailwind se integra perfectamente con frameworks modernos como React, Vue, Angular y Next.js. En estos entornos, puedes combinar Tailwind con componentes para crear sistemas de diseño robustos y mantenibles.</p>
      
      <h2>Consideraciones de rendimiento</h2>
      <p>Tailwind está diseñado pensando en el rendimiento. El proceso de purgado elimina todo el CSS no utilizado, y las clases de utilidad permiten un renderizado más eficiente ya que evitan la especificidad CSS compleja y las reglas anidadas.</p>
      
      <h2>Comunidad y ecosistema</h2>
      <p>Tailwind cuenta con una comunidad activa y un ecosistema creciente de plugins y herramientas. Existen plugins oficiales para tipografía, formularios y aspectos de interfaz comunes, así como numerosos plugins de la comunidad que extienden las capacidades del framework.</p>
      
      <h2>Cuándo usar Tailwind</h2>
      <p>Tailwind es ideal para proyectos donde la velocidad de desarrollo, la consistencia del diseño y la mantenibilidad a largo plazo son prioridades. Es particularmente efectivo en equipos donde múltiples desarrolladores trabajan en la misma base de código, ya que proporciona un lenguaje de diseño compartido.</p>
    `,
    image: "/placeholder.svg",
    category: "CSS"
  },
  {
    id: 4,
    title: "Autenticación en Next.js",
    slug: "autenticacion-nextjs",
    date: "10 de Diciembre, 2023",
    excerpt: "Guía completa para implementar autenticación segura en aplicaciones Next.js.",
    content: `
      <p>La autenticación es un componente crítico en muchas aplicaciones web modernas. En el contexto de Next.js, implementar autenticación de manera segura y eficiente requiere considerar las características únicas del framework, como el renderizado del lado del servidor y las rutas API.</p>
      
      <h2>Consideraciones únicas de Next.js</h2>
      <p>Next.js presenta desafíos y oportunidades específicas para la autenticación debido a su naturaleza híbrida. Las aplicaciones Next.js pueden renderizar contenido en el servidor, en el cliente, o generar páginas estáticas. Cada uno de estos enfoques requiere consideraciones diferentes para la autenticación.</p>
      
      <h2>Opciones populares de autenticación</h2>
      
      <h3>NextAuth.js</h3>
      <p>NextAuth.js se ha convertido en la solución de autenticación más popular para Next.js. Proporciona una implementación completa con soporte para múltiples proveedores (OAuth, credenciales, etc.), manejo de sesiones seguro, y una excelente integración con el ecosistema de Next.js.</p>
      
      <h3>Firebase Authentication</h3>
      <p>Firebase ofrece un servicio de autenticación administrado que se integra bien con Next.js. Proporciona autenticación con correo/contraseña, proveedores sociales, y autenticación anónima, junto con un panel de administración y herramientas de análisis.</p>
      
      <h3>Auth0</h3>
      <p>Auth0 es una plataforma de identidad como servicio que ofrece características avanzadas como autenticación multifactor, single sign-on, y análisis de seguridad. Es una buena opción para aplicaciones empresariales que requieren características de autenticación robustas.</p>
      
      <h3>Autenticación personalizada</h3>
      <p>Para proyectos con requisitos específicos, puedes implementar tu propio sistema de autenticación usando JSON Web Tokens (JWT) o cookies de sesión. Esto ofrece el máximo control pero requiere más trabajo para implementar correctamente todas las características de seguridad.</p>
      
      <h2>Patrones de implementación</h2>
      
      <h3>Protección de rutas</h3>
      <p>En Next.js, puedes proteger rutas a nivel de página usando funciones como getServerSideProps o middleware. Esto asegura que solo usuarios autenticados puedan acceder a ciertas páginas. Para componentes individuales, puedes usar hooks personalizados que verifiquen el estado de autenticación.</p>
      
      <h3>Manejo de sesiones</h3>
      <p>El manejo seguro de sesiones es crucial. Las sesiones pueden almacenarse en cookies HTTP-only (más seguras contra XSS), JWT almacenados en localStorage o sessionStorage, o combinaciones de ambos enfoques. Cada método tiene sus ventajas y consideraciones de seguridad.</p>
      
      <h3>Autenticación en tiempo real</h3>
      <p>Para aplicaciones que requieren actualizaciones en tiempo real del estado de autenticación, puedes combinar WebSockets o Server-Sent Events con tu sistema de autenticación. Esto es útil para características como "sesiones múltiples" o notificaciones de seguridad.</p>
      
      <h2>Consideraciones de seguridad</h2>
      
      <h3>Protección contra ataques comunes</h3>
      <p>Una implementación segura debe proteger contra ataques como CSRF (Cross-Site Request Forgery), XSS (Cross-Site Scripting), y fuerza bruta. Esto incluye validación adecuada de entradas, rate limiting, y encabezados de seguridad HTTP.</p>
      
      <h3>Almacenamiento seguro de tokens</h3>
      <p>Los tokens de acceso y refresh deben almacenarse de manera segura. Las cookies HTTP-only son generalmente más seguras que localStorage para tokens, ya que no son accesibles a JavaScript y pueden tener atributos de seguridad como Secure, HttpOnly, y SameSite.</p>
      
      <h3>Autenticación de dos factores</h3>
      <p>Para aplicaciones que manejan datos sensibles, considerar la implementación de autenticación de dos factores (2FA) añade una capa adicional de seguridad. Esto puede implementarse usando aplicaciones de autenticación como Google Authenticator o Authy.</p>
      
      <h2>Optimizaciones de rendimiento</h2>
      <p>La autenticación puede impactar el rendimiento de tu aplicación. Estrategias como el uso de tokens de corta duración con tokens de refresh, caching de sesiones, y verificación de tokens en el edge (usando middleware de Next.js) pueden ayudar a minimizar este impacto.</p>
      
      <h2>Pruebas y monitoreo</h2>
      <p>Implementar pruebas exhaustivas para tu sistema de autenticación es crucial. Esto incluye pruebas unitarias para funciones de autenticación, pruebas de integración para flujos de autenticación completos, y pruebas de seguridad para identificar vulnerabilidades. Además, monitorear intentos de autenticación fallidos puede ayudar a detectar ataques.</p>
      
      <h2>Conclusión</h2>
      <p>Implementar autenticación en Next.js requiere considerar múltiples aspectos incluyendo seguridad, rendimiento, y experiencia de usuario. Elegir la solución correcta depende de los requisitos específicos de tu aplicación, el nivel de seguridad necesario, y los recursos disponibles para el desarrollo y mantenimiento.</p>
    `,
    image: "/placeholder.svg",
    category: "Seguridad"
  },
  {
    id: 5,
    title: "Optimización de Rendimiento",
    slug: "optimizacion-rendimiento",
    date: "5 de Diciembre, 2023",
    excerpt: "Técnicas avanzadas para mejorar el rendimiento de tus aplicaciones web.",
    content: `
      <p>El rendimiento web es un factor crítico que afecta directamente la experiencia del usuario, la retención, y el posicionamiento en motores de búsqueda. En la era moderna de desarrollo web, optimizar el rendimiento requiere un enfoque integral que aborde múltiples aspectos de la aplicación.</p>
      
      <h2>Métricas clave de rendimiento</h2>
      
      <h3>Core Web Vitals</h3>
      <p>Google ha establecido las Core Web Vitals como las métricas fundamentales para medir la experiencia del usuario. Estas incluyen Largest Contentful Paint (LCP) que mide el rendimiento de carga, First Input Delay (FID) que evalúa la interactividad, y Cumulative Layout Shift (CLS) que cuantifica la estabilidad visual.</p>
      
      <h3>Otras métricas importantes</h3>
      <p>Además de las Core Web Vitals, métricas como Time to First Byte (TTFB), First Contentful Paint (FCP), y Total Blocking Time (TBT) proporcionan insights valiosos sobre diferentes aspectos del rendimiento de carga y renderizado.</p>
      
      <h2>Estrategias de optimización</h2>
      
      <h3>Optimización de assets</h3>
      <p>La optimización de imágenes, videos y otros assets es fundamental. Esto incluye compresión adecuada, uso de formatos modernos como WebP y AVIF, implementación de lazy loading, y entrega responsive basada en las capacidades del dispositivo y las condiciones de la red.</p>
      
      <h3>Optimización de JavaScript</h3>
      <p>JavaScript es a menudo el mayor contribuyente al tamaño de la página y al tiempo de ejecución. Técnicas como code splitting, tree shaking, y minificación avanzada pueden reducir significativamente el tamaño del bundle. Además, el uso de técnicas como prefetching y preloading puede mejorar la percepción de velocidad.</p>
      
      <h3>Optimización de CSS</h3>
      <p>CSS también puede impactar el rendimiento. La extracción de CSS crítico, la eliminación de CSS no utilizado, y la implementación de estrategias de carga progresiva pueden mejorar tanto el First Contentful Paint como el Cumulative Layout Shift.</p>
      
      <h2>Caching y CDN</h2>
      
      <h3>Estrategias de caching</h3>
      <p>Implementar estrategias de caching efectivas es crucial para el rendimiento. Esto incluye caching en el navegador usando Service Workers, caching en el servidor, y caching a nivel de CDN. Cada capa de caching sirve un propósito diferente y debe configurarse según el tipo de contenido.</p>
      
      <h3>Uso de CDN</h3>
      <p>Las Content Delivery Networks (CDN) distribuyen tu contenido en servidores alrededor del mundo, reduciendo la latencia para usuarios en diferentes ubicaciones geográficas. Una CDN bien configurada puede mejorar significativamente los tiempos de carga globales.</p>
      
      <h2>Optimizaciones específicas de frameworks</h2>
      
      <h3>Optimizaciones en React</h3>
      <p>En aplicaciones React, técnicas como memoización de componentes, uso adecuado de React.memo, useMemo y useCallback, y la implementación de virtualización de listas para grandes conjuntos de datos pueden mejorar drásticamente el rendimiento.</p>
      
      <h3>Optimizaciones en Next.js</h3>
      <p>Next.js ofrece optimizaciones integradas como Image Optimization, Automatic Static Optimization, y Incremental Static Regeneration. Aprovechar estas características, junto con la elección adecuada entre Static Generation, Server-side Rendering, y Client-side Rendering para cada página, es clave para el rendimiento óptimo.</p>
      
      <h2>Monitorización y análisis continuo</h2>
      
      <h3>Herramientas de análisis</h3>
      <p>Herramientas como Lighthouse, WebPageTest, y Chrome DevTools proporcionan insights detallados sobre el rendimiento. El monitoreo continuo en producción usando Real User Monitoring (RUM) y Synthetic Monitoring permite detectar y resolver problemas de rendimiento antes de que afecten significativamente a los usuarios.</p>
      
      <h3>Pruebas de rendimiento</h3>
      <p>Incorporar pruebas de rendimiento en el pipeline de desarrollo ayuda a prevenir regresiones. Esto incluye pruebas de carga, pruebas de estrés, y pruebas de rendimiento automatizadas que se ejecutan con cada cambio en el código.</p>
      
      <h2>Optimizaciones avanzadas</h2>
      
      <h3>Priorización de recursos</h3>
      <p>La priorización adecuada de recursos usando preload, prefetch, y preconnect puede mejorar significativamente la percepción de velocidad. Esta técnica asegura que los recursos críticos se carguen primero, mientras que los recursos no críticos se cargan más tarde o bajo demanda.</p>
      
      <h3>Optimización para redes lentas</h3>
      <p>Diseñar para condiciones de red variables es cada vez más importante. Técnicas como progressive enhancement, skeleton screens, y la entrega de versiones simplificadas del contenido para conexiones lentas mejoran la experiencia para todos los usuarios, independientemente de sus condiciones de red.</p>
      
      <h3>Server-side optimizations</h3>
      <p>Las optimizaciones del lado del servidor, como la compresión HTTP/2 y HTTP/3, el uso de edge computing, y la implementación de técnicas de renderizado progresivo, pueden reducir significativamente los tiempos de respuesta y mejorar la eficiencia general de la aplicación.</p>
      
      <h2>Cultura de rendimiento</h2>
      <p>Finalmente, crear una cultura organizacional que priorice el rendimiento es tan importante como las técnicas técnicas. Esto incluye establecer métricas de rendimiento como objetivos del equipo, realizar revisiones regulares de rendimiento, y asegurar que todos los miembros del equipo comprendan el impacto del rendimiento en los objetivos del negocio.</p>
    `,
    image: "/placeholder.svg",
    category: "Rendimiento"
  }
];

export function getPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  const normalizedSlug = decodeURIComponent(slug).toLowerCase();
  return posts.find(post => post.slug.toLowerCase() === normalizedSlug);
}

export function getRelatedPosts(currentSlug: string, limit: number = 4): PostPreview[] {
  return posts
    .filter(post => post.slug !== currentSlug)
    .slice(0, limit)
    .map(({ id, title, excerpt, slug, image, date, category }) => ({
      id,
      title,
      excerpt,
      slug,
      image,
      date,
      category
    }));
}

export function getFeaturedPost(): Post {
  return posts[0];
}

export function getRecentPosts(limit: number = 4): PostPreview[] {
  return posts
    .slice(1, limit + 1)
    .map(({ id, title, excerpt, slug, image, date, category }) => ({
      id,
      title,
      excerpt,
      slug,
      image,
      date,
      category
    }));
}
