window.APP_CONFIG = {
  "api": "api-pmng-https-isaac",
  "name": "PMNG",
  "tagline": "Proyecto PMNG de Isaac sobre HTTPS",
  "color": "#dc2626",
  "userRoleLabel": "Empleado",
  "labels": {
    "catalog": "Categorías",
    "catalogOne": "Categoría",
    "records": "Productos",
    "recordOne": "Producto",
    "title": "Nombre del producto",
    "detail": "Descripción",
    "amount": "Existencias",
    "date": "Fecha de caducidad"
  },
  "statuses": [
    {
      "value": "disponible",
      "label": "Disponible"
    },
    {
      "value": "agotado",
      "label": "Agotado"
    },
    {
      "value": "descontinuado",
      "label": "Descontinuado"
    }
  ],
  "authTheme": "isaac",
  "authTexts": {
    "login": "Acceso",
    "register": "Nueva cuenta",
    "submit": "Ingresar al sistema",
    "create": "Registrar cuenta",
    "email": "Correo institucional",
    "password": "Clave de acceso"
  },
  "hero": {
    "badge": "PMNG // ISAAC",
    "title": "Gestión de proyectos sin fricción",
    "text": "Plataforma desplegada en AWS EC2 con Docker, Jenkins y HTTPS.",
    "points": [
      "Despliegue continuo test → prod",
      "Tráfico cifrado con Let's Encrypt",
      "API REST protegida con JWT"
    ]
  }
};
