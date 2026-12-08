#!/usr/bin/env python3
"""يجمّع المشروع في ملف HTML واحد مستقل (خطوط + JS مضمّنة)."""
import base64, os, re

SRC = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(SRC, 'fonts')  # الخطوط المحلية جوه المشروع

def font_css():
    path = os.path.join(FONTS, 'fonts.css')
    css = open(path, encoding='utf-8').read()
    def sub(m):
        f = os.path.join(FONTS, os.path.basename(m.group(1)))
        if not os.path.isfile(f):
            return m.group(0)
        b64 = base64.b64encode(open(f, 'rb').read()).decode()
        return "url(data:font/woff2;base64,%s)" % b64
    return re.sub(r'url\(([^)]+\.woff2)\)', sub, css)

html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
parts = [open(os.path.join(SRC, f), encoding='utf-8').read()
         for f in ('units.js', 'units2.js', 'ielts.js', 'shadow.js', 'partner.js', 'ai.js')]
units = '\n'.join(parts)
app = open(os.path.join(SRC, 'app.js'), encoding='utf-8').read()

html = html.replace('</title>', '</title>\n<style id="fonts">\n%s\n</style>' % font_css(), 1)
html = re.sub(r'<script src="(units\.js|units2\.js|ielts\.js|shadow\.js|partner\.js|ai\.js)"></script>\n?', '', html)
html = html.replace('<script src="app.js"></script>', '<script>\n%s\n</script>\n<script>\n%s\n</script>' % (units, app))
app = ''


out = os.path.join(SRC, '..', 'speaksteps.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, round(os.path.getsize(out) / 1024), 'KB')
