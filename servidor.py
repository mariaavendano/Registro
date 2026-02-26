from flask import Flask, render_template, request

app = Flask(__name__,template_folder='template')

# Mostrar formulario
@app.route("/")
def formulario():
    return render_template("formulario.html")

# Recibir los datos
@app.route("/recibir", methods=["POST"])
def recibir():
    nombre = request.form.get("nombre")
    apellidos = request.form.get("apellidos")
    correo = request.form.get("correo")
    edad = request.form.get("edad")
    curso = request.form.get("curso")

    # Mostrar los datos recuperados
    print("Nombre:",nombre)
    print("Apellidos",apellidos)
    print("Correo:",correo)
    print("Curso:",curso)

    return f"""
    <h2>Datos recibidos correctamente</h2>
    Nombre: {nombre} {apellidos} <br>
    Correo: {correo} <br>
    Edad: {edad} <br>
    Curso: {curso}
"""
if __name__ == "__main__":
    app.run(debug=True)