import {build} from 'esbuild';
import {mkdirSync,cpSync,writeFileSync,appendFileSync} from 'node:fs';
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
 public:{credit:'Music by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 License, https://creativecommons.org/licenses/by/4.0/',
  tracks:[['immersed','Immersed','USUAN1600010'],['mirage','Mirage','USUAN1100877'],['eternal_hope','Eternal Hope','USUAN1100238']]}
}[set]
if(!sets)throw Error('MUSIC must be covers or public')
cpSync('music/'+set,'dist/music',{recursive:true})
writeFileSync('dist/music/tracks.json',JSON.stringify({credit:sets.credit,tracks:sets.tracks.map(([file,title])=>({file,title}))}))
appendFileSync('dist/CREDITS.txt','\n\nMUSIC\n'+sets.credit+'\n'+sets.tracks.map(([,t,i])=>i?'- "'+t+'": https://incompetech.com/music/royalty-free/index.html?isrc='+i:'- '+t).join('\n')+'\n')
