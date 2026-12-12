import * as T from 'three'
export const asset=name=>globalThis.gargantuaFiles?.[name]||'assets/'+name
let stars
export function starMap(){
 if(!stars){
  stars=new T.TextureLoader().load(asset('stars.webp'))
  stars.wrapS=T.RepeatWrapping
 }
 return stars
}
