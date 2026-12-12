import {build} from 'esbuild';
import {mkdirSync,cpSync} from 'node:fs';
mkdirSync('dist',{recursive:true})
for (let src of ['assets','index.html','styles.css','CREDITS.txt']) cpSync(src,'dist/'+src,{recursive:true})
await build({entryPoints:['src/main.js'],bundle:true,format:'iife',target:'es2021',loader:{'.wgsl':'text','.glsl':'text'},outfile:'dist/app.js',minify:true})
