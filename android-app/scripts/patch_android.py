"""Ajusta o projeto Android gerado: permissões de localização em segundo plano e versão do app."""
import re, sys

run = sys.argv[1] if len(sys.argv) > 1 else "1"

# 1) Permissões no AndroidManifest.xml
mp = "android/app/src/main/AndroidManifest.xml"
m = open(mp, encoding="utf-8").read()
perms = [
    "android.permission.INTERNET",
    "android.permission.ACCESS_COARSE_LOCATION",
    "android.permission.ACCESS_FINE_LOCATION",
    "android.permission.ACCESS_BACKGROUND_LOCATION",
    "android.permission.FOREGROUND_SERVICE",
    "android.permission.FOREGROUND_SERVICE_LOCATION",
    "android.permission.POST_NOTIFICATIONS",
    "android.permission.WAKE_LOCK",
]
add = ""
for p in perms:
    if p not in m:
        add += f'    <uses-permission android:name="{p}" />\n'
if add:
    m = m.replace("<application", add + "\n    <application", 1)
open(mp, "w", encoding="utf-8").write(m)

# 2) Número da versão (precisa subir a cada build para o Android aceitar a atualização)
gp = "android/app/build.gradle"
g = open(gp, encoding="utf-8").read()
g = re.sub(r"versionCode\s+\d+", f"versionCode {run}", g, count=1)
g = re.sub(r'versionName\s+"[^"]*"', f'versionName "1.{run}"', g, count=1)
open(gp, "w", encoding="utf-8").write(g)
print("Manifest e versão ajustados (build", run, ")")
