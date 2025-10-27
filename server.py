from flask import Flask, render_template
from flask import send_from_directory
app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')  # Flask busca en la carpeta /templates/

@app.route('/descargar-cv')
def descargar_cv():
    return send_from_directory('static/docs', 'CV.pdf', as_attachment=True)

@app.route('/menu')
def show_menu():
    return render_template('Menu_.html')

@app.route('/store')
def show_store():
    return render_template('tienda.html')

@app.route('/download-scripts')
def download_scripts():
    return send_from_directory('static', 'download_scripts.zip', as_attachment=True)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5500, debug=True)