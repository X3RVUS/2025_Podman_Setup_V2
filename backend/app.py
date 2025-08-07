from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Erlaubt CORS für alle Domains

# Beispiel-API-Endpunkt: nimmt 'input', gibt 'result' zurück
@app.route('/api/process', methods=['POST'])
def process():
    data = request.json
    user_input = data.get('input', '')
    # Beispiel: Input in Großbuchstaben zurückgeben
    result = user_input.upper()
    return jsonify({"result": result})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
