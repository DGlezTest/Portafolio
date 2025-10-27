"""
from http.server import SimpleHTTPRequestHandler, HTTPServer 

host = '0.0.0.0'  # Escuchar desde cualquier dirección de red
puerto = 5500

servidor = HTTPServer((host, puerto), SimpleHTTPRequestHandler)
print(f"Servidor corriendo en http://{host}:{puerto}")
servidor.serve_forever()
 """
from flask import Flask, request, render_template_string

app = Flask(__name__)

@app.route('/')
def home():
    with open('index.html', encoding='utf-8') as f:
        return f.read()



if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5500, debug=True)
