# --- Importaciones principales ---
from flask import Flask, render_template, request, redirect, url_for, flash, session
import pymysql
import os
import re
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'supersecretkey'  # Cambia esto por una clave segura en producción

# Configuración de la base de datos (valores por defecto según conexión proporcionada)
DB_HOST = os.getenv('DB_HOST', 'hackathon.czsqs8q6ub23.us-east-1.rds.amazonaws.com')
DB_PORT = int(os.getenv('DB_PORT', '3306'))
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', 'keylogers')
DB_NAME = os.getenv('DB_NAME', 'hackathon_db')

def get_db_connection():
    return pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        cursorclass=pymysql.cursors.DictCursor
    )


@app.context_processor
def inject_current_year():
    """Provide current_year to all templates to avoid relying on Jinja date filter."""
    return {'current_year': datetime.utcnow().year}

# ========================================
# RUTAS PÚBLICAS
# ========================================

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        # Campos de la tabla "computadora"
        codigo = request.form.get('codigo', '').strip()
        tipoEquipo = request.form.get('tipoEquipo', '').strip()
        marca = request.form.get('marca', '').strip()
        modelo = request.form.get('modelo', '').strip()
        sistemaOperativo = request.form.get('sistemaOperativo', '').strip()
        RAM = request.form.get('RAM', '').strip()
        almacenamiento = request.form.get('almacenamiento', '').strip()
        FechaMantenieminto = request.form.get('FechaMantenieminto', '').strip()
        estado = request.form.get('estado', 'activo').strip()

        # Server-side validations
        errors = []
        if not codigo or len(codigo) != 4:
            errors.append('El campo "codigo" es obligatorio y debe tener exactamente 4 caracteres.')
        if tipoEquipo not in ('Lenovo', 'LG'):
            errors.append('Tipo de equipo inválido.')
        if marca not in ('supercomputadoras', 'mainframes'):
            errors.append('Marca inválida.')
        if not modelo or len(modelo) < 1 or len(modelo) > 50:
            errors.append('Modelo inválido (1-50 caracteres).')
        if sistemaOperativo not in ('windows', 'Linux'):
            errors.append('Sistema operativo inválido.')
        if not RAM or len(RAM) > 15:
            errors.append('RAM inválida (máx 15 caracteres).')
        if not almacenamiento or len(almacenamiento) > 50:
            errors.append('Almacenamiento inválido (máx 50 caracteres).')
        if estado not in ('activo', 'inactivo'):
            errors.append('Estado inválido.')

        # FechaMantenieminto debe ser fecha válida AAAA-MM-DD
        if not FechaMantenieminto:
            errors.append('La fecha de mantenimiento es obligatoria.')
        else:
            try:
                datetime.strptime(FechaMantenieminto, '%Y-%m-%d')
            except ValueError:
                errors.append('Fecha de mantenimiento inválida. Use formato AAAA-MM-DD.')

        if errors:
            for err in errors:
                flash(err, 'error')
            return render_template('contact.html')

        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                sql = ("INSERT INTO computadora (codigo, tipoEquipo, marca, modelo, sistemaOperativo, RAM, almacenamiento, FechaMantenieminto, estado) "
                       "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)")
                cursor.execute(sql, (codigo, tipoEquipo, marca, modelo, sistemaOperativo, RAM, almacenamiento, FechaMantenieminto, estado))
                conn.commit()
                flash('Computadora registrada exitosamente', 'success')
        except Exception as e:
            flash(f'Error al guardar registro: {str(e)}', 'error')
        finally:
            conn.close()
        return redirect(url_for('contact'))
    return render_template('contact.html')




# ========================================
# INICIALIZACIÓN
# ========================================

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
