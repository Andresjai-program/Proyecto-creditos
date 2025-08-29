#!/usr/bin/env python3
"""
Servidor web simple para Simulador de Créditos
Sistema Educativo de Análisis Crediticio con IA
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

class SimuladorCreditosServer:
    def __init__(self, port=8000):
        self.port = port
        self.handler = http.server.SimpleHTTPRequestHandler
        
    def start(self):
        """Iniciar el servidor web"""
        try:
            with socketserver.TCPServer(("", self.port), self.handler) as httpd:
                print("🚀 Simulador de Créditos - Servidor iniciado!")
                print(f"📱 Abriendo en: http://localhost:{self.port}")
                print("🔄 Presiona Ctrl+C para detener el servidor")
                print("=" * 50)
                
                # Abrir automáticamente en el navegador
                webbrowser.open(f'http://localhost:{self.port}')
                
                # Mantener el servidor corriendo
                httpd.serve_forever()
                
        except KeyboardInterrupt:
            print("\n🛑 Servidor detenido por el usuario")
        except OSError as e:
            if e.errno == 48:  # Puerto ya en uso
                print(f"❌ Error: El puerto {self.port} ya está en uso")
                print(f"💡 Intenta con otro puerto: python main.py --port 8001")
            else:
                print(f"❌ Error al iniciar el servidor: {e}")
        except Exception as e:
            print(f"❌ Error inesperado: {e}")

def check_files():
    """Verificar que todos los archivos necesarios existan"""
    required_files = ['index.html', 'styles.css', 'script.js']
    missing_files = []
    
    for file in required_files:
        if not Path(file).exists():
            missing_files.append(file)
    
    if missing_files:
        print("❌ Archivos faltantes:")
        for file in missing_files:
            print(f"   - {file}")
        print("\n💡 Asegúrate de que todos los archivos estén en el mismo directorio")
        return False
    
    print("✅ Todos los archivos necesarios encontrados")
    return True

def main():
    """Función principal"""
    print("🎓 Simulador de Créditos - Sistema Educativo")
    print("=" * 50)
    
    # Verificar archivos
    if not check_files():
        return
    
    # Iniciar servidor
    server = SimuladorCreditosServer()
    server.start()

if __name__ == "__main__":
    main()
