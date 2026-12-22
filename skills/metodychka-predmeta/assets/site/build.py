import json,os,re,base64,html
rd=lambda p:open(p,encoding='utf-8').read()
C=json.loads(rd('course.json'));Q=[]
EN=C.get('lang')=='en';esc=lambda s:html.escape(s,quote=True)
W=('Check yourself','Finish it yourself','Answer. ',' (extra)','This topic is not ready yet.','Go to topic') if EN else ('Перевір себе','Заверши сам','Відповідь. ',' (додатково)','Тема ще готується.','Перейти до теми')
for t in C['topics']:
    f='t%02d'%t['n'];p='topics/'+f+'.html'
    t['html']=re.sub(r'<!--.*?-->','',rd(p),flags=re.S) if os.path.exists(p) else '<p>'+W[4]+'</p>'
    if os.path.exists('quizlet/'+f+'.txt'):Q+=rd('quizlet/'+f+'.txt').strip('\n').split('\n')
data=json.dumps(C,ensure_ascii=False).replace('<','\\u003c')
tag=lambda s:'<script>'+s.replace('</script','<\\/script')+'</script>'
# one <script> per lab file: a syntax error in one topic must not break the whole site
labs=''.join(tag(rd('labs/'+x)) for x in sorted(os.listdir('labs')) if x.endswith('.js')) if os.path.isdir('labs') else ''
root=':root{--t-check:"%s";--t-half:"%s";--t-ans:"%s";--t-extra:"%s"}'%W[:4]
def page(css,js):
    return ('<!DOCTYPE html><html lang="'+('en' if EN else 'uk')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(C['title'])+'</title>'+css+'<style>'+root+rd('src/style.css')+'</style></head><body><header class="top"><a href="#home">'+esc(C['title'])+'</a><select id="sel" aria-label="'+W[5]+'"></select></header><main id="app"></main><script type="application/json" id="data">'+data+'</script>'+js+tag(rd('src/app.js'))+labs+tag('start();')+'</body></html>')
open('index.html','w',encoding='utf-8').write(page('<link rel="stylesheet" href="katex/katex.min.css">','<script src="katex/katex.min.js"></script>'))
b64=lambda m:'src:url(data:font/woff2;base64,'+base64.b64encode(open('katex/fonts/'+m.group(1),'rb').read()).decode()+') format("woff2")'
css=re.sub(r'src:url\(fonts/([\w-]+\.woff2)\)[^;}]*',b64,rd('katex/katex.min.css'))
open('single.html','w',encoding='utf-8').write(page('<style>'+css+'</style>',tag(rd('katex/katex.min.js'))))
open('quizlet.txt','w',encoding='utf-8').write('\n'.join(Q)+'\n')
print('built: topics',len(C['topics']),'cards',len(Q))
