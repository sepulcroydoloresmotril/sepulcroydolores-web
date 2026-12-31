"""Emula la especificidad de los estilos con ámbito de Astro: añade :not(._) (0,1,0) a cada
selector compuesto, salvo :global(...), html/:root/body y reglas dentro de @keyframes. Idempotente."""
import re, sys
MARK=':not(._)'
def split_top(s, seps):
    out=[];depth=0;cur=''
    for ch in s:
        if ch in '([':depth+=1
        elif ch in ')]':depth-=1
        if depth==0 and ch in seps:
            out.append(cur);out.append(ch);cur=''
        else: cur+=ch
    out.append(cur);return out
def bump(comp):
    c=comp.strip()
    if not c or MARK in c or c.startswith(':global') or re.match(r'^(html|:root|body)\b',c) or c=='*': return comp
    m=re.search(r'::',c)
    i=m.start() if m else len(c)
    new=c[:i]+MARK+c[i:]
    return comp.replace(c,new)
def sel(s):
    parts=[]
    for i,p in enumerate(split_top(s,',')):
        if p==',':parts.append(p);continue
        toks=split_top(p,' >+~')
        parts.append(''.join(t if t in ' >+~' else bump(t) for t in toks))
    return ''.join(parts)
for path in sys.argv[1:]:
    css=open(path).read();out='';i=0;stack=[]
    for m in re.finditer(r'([^{}]*)\{|\}',css):
        out+=css[i:m.start()];i=m.end()
        if m.group(0)=='}':stack.pop() if stack else None;out+='}';continue
        pre=m.group(1)
        lead=re.match(r'^(\s*(?:/\*.*?\*/\s*)*)',pre,re.S).group(1);s=pre[len(lead):]
        if s.lstrip().startswith('@'):
            stack.append('kf' if 'keyframes' in s else 'at');out+=pre+'{';continue
        if 'kf' in stack: stack.append('r');out+=pre+'{';continue
        stack.append('r');out+=lead+sel(s.rstrip())+(s[len(s.rstrip()):])+'{'
    out+=css[i:];open(path,'w').write(out);print('ok',path)
