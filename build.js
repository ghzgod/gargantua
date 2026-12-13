import {build} from 'esbuild';
import {mkdirSync,cpSync,writeFileSync,appendFileSync,rmSync} from 'node:fs';
import {execSync} from 'node:child_process';
// Version 5.N counts commits, including the one a dirty tree is about to make.
const git=c=>{try{return execSync('git '+c,{stdio:['ignore','pipe','ignore']}).toString().trim()}catch{return ''}}
const build_={version:'5.'+((+git('rev-list --count HEAD')||0)+(git('status --porcelain --untracked-files=no')?1:0)),time:Date.now()}
mkdirSync('dist',{recursive:true})
for (let src of ['assets','index.html','styles.css','CREDITS.txt']) cpSync(src,'dist/'+src,{recursive:true})
await build({entryPoints:['src/main.js'],bundle:true,format:'iife',target:'es2021',loader:{'.wgsl':'text','.glsl':'text'},outfile:'dist/app.js',minify:true,define:{__BUILD__:JSON.stringify(build_)}})
const set=process.env.MUSIC||'covers'
const sets={
 covers:{credit:'"Interstellar but it\'s lofi beats" by Chill Astronaut, https://www.youtube.com/watch?v=c1UYzuk_B9E . Covers of Hans Zimmer\'s Interstellar score. Not licensed for redistribution; included in private local builds only.',
  tracks:[['day_one','Day One'],['stay','Stay'],['mountains','Mountains'],['no_time_for_caution','No Time for Caution'],['detach','Detach'],['cornfield_chase','Cornfield Chase']]},
 public:{credit:'Original score for Gargantua, performed in real time with Web Audio.',tracks:[]}
}[set]
if(!sets)throw Error('MUSIC must be covers or public')
// The offline archive includes every file here, so private tracks cannot carry over between builds.
rmSync('dist/music',{recursive:true,force:true})
mkdirSync('dist/music')
if(set==='covers')cpSync('music/covers','dist/music',{recursive:true})
writeFileSync('dist/music/tracks.json',JSON.stringify({score:set==='public'?'original':'covers',credit:sets.credit,tracks:sets.tracks.map(([file,title])=>({file,title}))}))
appendFileSync('dist/CREDITS.txt','\n\nMUSIC\n'+sets.credit+'\n'+sets.tracks.map(([,t])=>'- '+t).join('\n')+'\n')
writeFileSync('dist/version.json',JSON.stringify(build_))
