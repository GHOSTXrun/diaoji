from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import webbrowser,os
os.chdir(Path(__file__).resolve().parent/'offline')
SimpleHTTPRequestHandler.extensions_map['.mjs']='text/javascript'
with ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler) as server:
    url='http://127.0.0.1:%d/'%server.server_port
    print(url,flush=True)
    webbrowser.open(url)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
