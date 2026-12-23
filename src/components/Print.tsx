/** Small vector editions shared by the journal and studio pages. */
export function Print({edition = 0}: {edition?:number}) {
  const shapes = ['rings','fold','orb','stair','twist']
  const shape = shapes[edition%5]
  return <svg className={'edition tone-'+(edition%3)} viewBox="0 0 360 248" aria-hidden="true">
    <g transform={'translate(180 124) rotate('+(edition%2 ? 21 : -24)+')'} stroke="currentColor" strokeWidth="1.6">
      {Array.from({length:23}, (_,i)=>{
        const x=i-11
        const fill=i===22?'var(--face)':'var(--paper)'
        switch(shape){
          case 'orb':return <ellipse key={i} cx={x*9} rx={Math.round(46*Math.sqrt(1-(x/12)**2))} ry={Math.round(101*Math.sqrt(1-(x/12)**2))} fill={i===15?'var(--face)':'none'}/>
          case 'fold':return <rect key={i} x={x*6-58} y="-81" width="116" height="162" rx="12" transform={'rotate('+x*3+')'} fill={fill}/>
          case 'twist':return <rect key={i} x="-76" y="-76" width="152" height="152" rx="35" transform={'translate('+x*5+' 0) rotate('+x*5+')'} fill={fill}/>
          case 'stair':return <path key={i} transform={'translate('+x*6+' '+x*0.8+')'} d="M-68 61v-80l63-52h73v80L5 61Z" fill={fill}/>
          default:return <ellipse key={i} cx={x*7} rx="55" ry="91" fill={fill}/>
        }
      })}
      {shape!=='orb' && <g transform={shape==='fold'?'rotate(33) translate(66 0)':'translate('+(shape==='rings'?77:59)+' 0)'}>
        <path d="M-19 19 19-19M-18-19h37v37" strokeWidth="5" fill="none"/>
      </g>}
    </g>
  </svg>
}
