# Instrucciones para Activar el Catálogo

## Problema Identificado
El catálogo no mostraba productos porque:
1. **Producto ID 1** estaba marcado como "Agotado" en lugar de "Disponible"
2. **Producto ID 11** (Pan) no tenía entrada en la tabla `stock_actual`

## Cambios Realizados (Mínimos)
Se han actualizado 2 cosas en `mercapleno (1).sql`:

### 1. Producto 1: Cambio de "Agotado" → "Disponible"
```sql
-- Antes: 'Agotado'
-- Ahora: 'Disponible'
```

### 2. Producto 11: Agregado stock
```sql
-- Nuevo registro en stock_actual:
(11, 11, 2, 100, '2025-12-31')
```

## Pasos para Aplicar

### Opción A: Ejecutar el SQL actualizado (Recomendado)
1. Abre phpMyAdmin o tu cliente MySQL
2. Selecciona la base de datos `mercapleno`
3. Ve a **Importar** y carga el archivo actualizado: `mercapleno (1).sql`
4. O ejecuta estos 2 comandos SQL directos:

```sql
-- Cambiar producto 1 a Disponible
UPDATE productos SET estado = 'Disponible' WHERE id_productos = 1;

-- Agregar stock para producto 11
INSERT INTO stock_actual (id_inventario, id_productos, id_movimiento, stock, fecha_vencimiento) 
VALUES (11, 11, 2, 100, '2025-12-31');
```

### Opción B: Verificar Backend
Asegúrate de que el backend NestJS esté corriendo:
```bash
cd Compacto\ -\ copia/mercapleno-backend
npm run start
```

## Resultado
Después de aplicar los cambios, el catálogo mostrará:
- 10 productos con stock disponible (101 productos en total)
- Filtros por categoría, búsqueda y rango de precio funcionando

---

**Nota:** Los cambios son MÍNIMOS y solo modifican datos existentes sin alterar la estructura.
