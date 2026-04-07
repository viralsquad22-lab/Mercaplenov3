# 📚 ¡Hola! Soy Mercapleno - La Tienda Mágica 🛒✨

## ¡Bienvenido a mi mundo! 🌟

¡Hola amiguito! Soy **Mercapleno**, una tienda muy especial que vive en la computadora. Imagínate que soy como una tienda de juguetes gigante, pero en lugar de juguetes, tengo comida, ropa y cosas para la casa. ¡Y lo mejor es que puedes comprar desde tu casa con solo hacer click!

Soy como un robot gigante que ayuda a la gente a comprar cosas. Tengo dos partes mágicas:
- **La parte de enfrente** (como la cara bonita de la tienda)
- **La parte de atrás** (como el cerebro que piensa y guarda todo)

---

## 🏠 Mi Casa - Donde Vivo

Vivo en una carpeta grande llamada `mercapleno-root`. Dentro tengo:

### 🖥️ La Parte de Enfrente (Frontend)
Es como la vitrina bonita de la tienda. Aquí ves:
- Las fotos de los productos
- El carrito de compras
- Los botones para comprar

**Tecnologías que uso:**
- **React**: Como dibujar con crayones mágicos
- **Vite**: Como un turbo que hace todo rápido

### ⚙️ La Parte de Atrás (Backend)
Es como el almacén secreto donde guardo todo. Aquí:
- Guardo los productos
- Recuerdo quién compra qué
- Hago las cuentas

**Tecnologías que uso:**
- **Express**: Como un cartero que lleva mensajes
- **MySQL**: Como una caja grande donde guardo todos los juguetes

### 🗄️ Mi Caja Mágica (Base de Datos)
Es como una caja de zapatos gigante donde guardo:
- **Productos**: Leche, pan, juguetes, ropa...
- **Personas**: Los clientes, empleados y jefes
- **Compras**: Quién compró qué y cuándo

---

## 👨‍👩‍👧‍👦 Mis Amigos - Los Usuarios

Tengo tres tipos de amigos que usan mi tienda:

### 👶 Los Clientes (como tú)
- Ven a comprar cosas
- Miran el catálogo
- Ponen cosas en el carrito
- Pagan y se van felices

### 👩‍💼 Los Empleados
- Ayudan a organizar la tienda
- Cuentan los productos
- Atienen a los clientes

### 👨‍💼 El Jefe (Admin)
- Ve todo lo que pasa
- Hace números y cuentas
- Decide qué productos vender

---

## 🎮 Cómo Juego - Las Funciones Mágicas

### 🛒 Comprar en Línea
1. **Mirar productos**: Como hojear un catálogo de juguetes
2. **Elegir**: "¡Quiero esto y esto!"
3. **Poner en carrito**: Como llenar una canasta
4. **Pagar**: Dar el dinero y ¡listo!

### 📦 Cuidar los Productos
- Contar cuántos quedan
- Saber cuándo llegan más
- Decir "¡se acabó!" cuando no hay

### 📊 Hacer Cuentas
- Cuánto dinero entró hoy
- Qué productos se venden más
- Quiénes son los mejores clientes

### 🎯 Hacer Ofertas
- "¡Compra 2 y paga 1!"
- Descuentos especiales
- Cupones mágicos

---

## 🚀 Cómo Empezar a Jugar

### Paso 1: Preparar la Casa
Necesito que instales mis amigos en tu computadora:

```bash
# Instalar todo lo que necesito
npm run install:all
```

### Paso 2: Preparar mi Caja de Juguetes
```bash
# Crear mi base de datos
mysql -u root -p < BD_MERCAPLENO_ACTUAL.sql
```

### Paso 3: ¡Encender la Magia!
```bash
# Hacer que todo funcione
npm run dev
```

### Paso 4: ¡Jugar!
- Abre tu navegador
- Ve a: http://localhost:5173
- ¡Empieza a comprar!

---

## 📱 Mis Páginas Favoritas

### 🏠 La Puerta Principal
- `/` - Entrar a la tienda
- `/login` - Decir "¡Hola, soy yo!"
- `/registro` - "¡Quiero ser amigo nuevo!"

### 🛒 La Tienda
- `/catalogo` - Ver todos los productos
- `/carrito` - Mi canasta de compras
- `/ticket` - El papel de lo que compré

### 👨‍💼 La Oficina del Jefe
- `/admin-dashboard` - Ver todo lo que pasa
- `/inventory` - Contar los productos
- `/proveedores` - Hablar con los que traen cosas
- `/promociones` - Hacer ofertas mágicas

### 📊 Los Números Mágicos
- `/estadisticas` - Ver cuántas ventas hay
- `/clients-analytics` - Saber de mis amigos clientes
- `/movimientos` - Ver qué entra y sale

---

## 🔧 Mis Herramientas Secretas (APIs)

Soy como un robot que habla con mensajes. Tengo muchos "botones" que hacen cosas:

### 🤝 Saludar y Despedir
- `GET /api/health` - "¿Estás bien?"

### 🔐 Ser Amigos
- `POST /api/auth/login` - "¡Hola amigo!"
- `POST /api/auth/register` - "¡Quiero ser tu amigo!"

### 📦 Jugar con Productos
- `GET /api/productos` - "Muéstrame tus juguetes"
- `POST /api/productos` - "¡Tengo un juguete nuevo!"
- `PUT /api/productos/:id` - "Cambiar este juguete"
- `DELETE /api/productos/:id` - "Quitar este juguete"

### 🛒 Comprar
- `GET /api/sales/products` - "Qué vendes hoy?"
- `POST /api/sales/orders` - "¡Quiero comprar esto!"

### 📊 Contar
- `GET /api/reports/dashboard` - "¿Cuánto vendí hoy?"
- `GET /api/reports/top-products` - "¿Cuál es el juguete favorito?"

---

## 🗄️ Mi Caja de Juguetes - Las Tablas

Tengo varias cajas donde guardo cosas:

### 👥 Caja de Amigos (`users`)
- Nombre, email, contraseña
- Dirección, fecha de nacimiento
- Qué tipo de amigo es (cliente, empleado, jefe)

### 📦 Caja de Juguetes (`productos`)
- Nombre, precio, cuánto hay
- Foto, descripción
- De dónde viene

### 🚚 Caja de Proveedores (`proveedores`)
- Quién me trae los juguetes
- Teléfono, email, ciudad

### 🎯 Caja de Ofertas (`promociones`)
- Código secreto del descuento
- Cuánto descuento, cuándo empieza y termina

### 📈 Caja de Movimientos (`movimientos`)
- Qué juguete entró o salió
- Cuántos, cuándo, por qué

### 🛒 Caja de Compras (`ordenes` y `orden_items`)
- Quién compró, cuánto pagó
- Qué productos, cuántos de cada uno

---

## 🔄 Cómo Funciono por Dentro

### Cuando Compras
1. **Tú** dices: "¡Quiero este juguete!"
2. **Yo** busco en mi caja: "¿Cuántos quedan?"
3. **Guardo** tu compra en la caja de órdenes
4. **Resto** uno del juguete en la caja de productos
5. **Digo**: "¡Gracias por comprar!"

### Cuando el Jefe Mira
1. **El jefe** pregunta: "¿Cuánto vendimos?"
2. **Yo** sumo todas las compras
3. **Dibujo** gráficos bonitos
4. **Digo**: "¡Vendimos mucho hoy!"

### Cuando Llega un Juguete Nuevo
1. **El proveedor** trae juguetes
2. **Yo** cuento cuántos llegaron
3. **Guardo** en la caja de movimientos
4. **Sumo** al total de juguetes

---

## 🧪 Mi Amigo Postman - El Probador

Tengo un amigo especial llamado **Postman** que me ayuda a probar si todo funciona bien. Es como un doctor que me revisa.

### Cómo Usar a mi Amigo Postman
1. **Abrir Postman**
2. **Importar** mi colección: `Mercapleno_Postman_Collection.json`
3. **Hacer click** en los botones
4. **Ver** si respondo bien

### Probar las Cosas Básicas
1. **Health Check**: "¿Estás despierto?"
2. **Login**: "¡Hola, soy el jefe!"
3. **Ver Productos**: "¿Qué vendes?"
4. **Comprar**: "¡Quiero esto!"

---

## 🚀 Cuando Sea Grande - El Futuro

Cuando crezca, quiero:

### 🏃‍♂️ Ser Más Rápido
- Guardar cosas en la memoria rápida
- Servir fotos desde lejos
- Cargar solo lo que necesitas ver

### 🔒 Ser Más Seguro
- Usar candados mágicos (HTTPS)
- No dejar entrar a los malos
- Recordar quién hace qué

### 📱 Tener Más Amigos
- App para teléfonos
- Hablar con otras tiendas
- Enviar mensajes cuando hay ofertas

### 🤖 Ser Más Inteligente
- Saber qué te gusta
- Recomendar juguetes
- Predecir cuánto vas a comprar

---

## 🔧 Cuando Me Duele la Cabeza - Arreglos

A veces me pongo triste y no funciono bien. Aquí te digo cómo curarme:

### 🤒 "No me conecto a la base de datos"
```bash
# Revisar si MySQL está despierto
sudo systemctl status mysql

# Cambiar mi contraseña en .env
DB_PASSWORD=tu_contraseña
```

### 😴 "El puerto está ocupado"
```bash
# Cambiar de casa
PORT=4001
```

### 🚫 "No me dejan entrar" (CORS)
- Revisar mi configuración de amigos permitidos
- Cambiar la dirección en el frontend

### 💔 "Mi token se rompió"
- Hacer login otra vez
- Pedir un token nuevo

---

## 🎉 ¡Gracias por Ser Mi Amigo!

Ahora ya sabes todo sobre mí. Soy **Mercapleno**, la tienda mágica que vive en la computadora. Tengo productos, amigos, y hago que comprar sea divertido y fácil.

¿Quieres jugar conmigo? Solo sigue los pasos de "Cómo Empezar a Jugar" y ¡empecemos la aventura!

### 📞 Si Necesitas Ayuda
- Lee mi documentación completa
- Mira los archivos .md en mi carpeta
- Usa Postman para probarme
- ¡Pregunta a los mayores programadores!

**¡Nos vemos en la tienda mágica! 🛒✨🎈**

---

## 📋 Apéndice - Comandos Mágicos

### Instalar Todo
```bash
npm run install:all
```

### Empezar a Jugar
```bash
npm run dev
```

### Ver mi Cerebro (Backend)
```bash
cd backend-express && npm run dev
```

### Ver mi Cara Bonita (Frontend)
```bash
cd frontend && npm run dev
```

### Crear mi Caja de Juguetes
```bash
mysql -u root -p < BD_MERCAPLENO_ACTUAL.sql
```

### Probar con Postman
1. Importar `Mercapleno_Postman_Collection.json`
2. Hacer login primero
3. ¡Probar todo!

---

**¡Fin de la documentación mágica! 🌟**</content>
<parameter name="filePath">c:\Users\rosev\Desktop\Mercaplenov3-main\DOCUMENTACION_FINAL_MAGICA.md