# 📚 Experiencia en Riesgo de Crédito

Un libro digital interactivo sobre experiencias prácticas en gestión de riesgo crediticio, construido con MkDocs Material.

## 🚀 Vista Previa

Puedes ver el libro en línea en: [https://tu-usuario.github.io/libro-riesgo-credito/](https://tu-usuario.github.io/libro-riesgo-credito/)

## 📖 Contenido

Este libro cubre:

- **Fundamentos** del riesgo de crédito
- **Modelos y metodologías** avanzadas
- **Gestión de carteras** crediticias
- **Casos prácticos** reales
- **Herramientas y tecnología** para implementación

## 🛠️ Desarrollo Local

### Prerrequisitos

- Python 3.8+
- Git

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/libro-riesgo-credito.git
cd libro-riesgo-credito
```

2. Crea un entorno virtual:
```bash
python -m venv venv
```

3. Activa el entorno virtual:
```bash
# En Windows
venv\Scripts\activate

# En macOS/Linux
source venv/bin/activate
```

4. Instala las dependencias:
```bash
pip install -r requirements.txt
```

### Ejecutar localmente

```bash
mkdocs serve
```

El sitio estará disponible en `http://127.0.0.1:8000`

### Construir el sitio

```bash
mkdocs build
```

## 🚀 Despliegue

El sitio se despliega automáticamente en GitHub Pages cuando se hace push a la rama `main` usando GitHub Actions.

### Configuración manual de GitHub Pages

1. Ve a Settings > Pages en tu repositorio
2. Selecciona "GitHub Actions" como fuente
3. El workflow se ejecutará automáticamente

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📝 Estructura del Proyecto

```
libro-riesgo-credito/
├── docs/                          # Contenido del libro
│   ├── index.md                   # Página principal
│   ├── about.md                   # Sobre el autor
│   ├── fundamentos/               # Fundamentos del riesgo
│   ├── modelos/                   # Modelos y metodologías
│   ├── carteras/                  # Gestión de carteras
│   ├── casos/                     # Casos prácticos
│   ├── herramientas/              # Herramientas y tecnología
│   ├── recursos/                  # Recursos adicionales
│   ├── stylesheets/               # CSS personalizado
│   └── javascripts/               # JavaScript personalizado
├── .github/workflows/             # GitHub Actions
├── mkdocs.yml                     # Configuración de MkDocs
├── requirements.txt               # Dependencias Python
└── README.md                      # Este archivo
```

## 🔧 Tecnologías Utilizadas

- [MkDocs](https://www.mkdocs.org/) - Generador de sitios estáticos
- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) - Tema Material Design
- [Mermaid](https://mermaid-js.github.io/) - Diagramas y gráficos
- [MathJax](https://www.mathjax.org/) - Fórmulas matemáticas
- [GitHub Actions](https://github.com/features/actions) - CI/CD
- [GitHub Pages](https://pages.github.com/) - Hosting

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

**[Tu Nombre]**
- LinkedIn: [tu-perfil](https://linkedin.com/in/tu-perfil)
- GitHub: [@tu-usuario](https://github.com/tu-usuario)

---

⭐ Si este proyecto te resulta útil, ¡no olvides darle una estrella!
