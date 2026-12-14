#!/usr/bin/env python3
# wrapper: emula "blender [-b] [--factory-startup] [arquivo.blend] [-P script.py] [--python-expr expr] [-- args]" usando o módulo bpy
import sys, os, runpy
a = sys.argv[1:]; rest = []
if "--" in a: i = a.index("--"); rest = a[i+1:]; a = a[:i]
import bpy
scripts, exprs, blend = [], [], None
j = 0
while j < len(a):
    x = a[j]
    if x in ("-P", "--python"): scripts.append(a[j+1]); j += 2; continue
    if x == "--python-expr": exprs.append(a[j+1]); j += 2; continue
    if x in ("-b", "--background", "--factory-startup", "-noaudio", "--disable-autoexec", "-y"): j += 1; continue
    if x.endswith(".blend"): blend = x
    j += 1
if blend: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend))
for s in scripts:
    sys.argv = ["blender"] + a + ["--"] + rest
    sp = os.path.abspath(s); sys.path.insert(0, os.path.dirname(sp))
    runpy.run_path(sp, run_name="__main__")
for e in exprs: exec(e)
